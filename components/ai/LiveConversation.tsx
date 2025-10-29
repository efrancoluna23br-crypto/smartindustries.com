'use client';

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { useToast } from "../ui/use-toast";
import { LoaderCircle, Mic, MicOff, Rss } from "lucide-react";
import { GoogleGenAI, LiveSession, LiveServerMessage, Modality, Blob } from '@google/genai';
import { encode, decode, decodeAudioData } from '@/lib/audioUtils';
// FIX: Added missing import for Label component.
import { Label } from "../ui/label";

export function LiveConversation({ dict, commonDict }: { dict: any, commonDict: any }) {
    const [status, setStatus] = useState<'idle' | 'connecting' | 'listening' | 'error'>('idle');
    const [transcription, setTranscription] = useState({ user: '', model: '' });
    const { toast } = useToast();

    const sessionPromiseRef = useRef<Promise<LiveSession> | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const inputAudioContextRef = useRef<AudioContext | null>(null);
    const outputAudioContextRef = useRef<AudioContext | null>(null);
    const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
    const mediaStreamSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
    const nextStartTimeRef = useRef(0);
    const audioSourcesRef = useRef(new Set<AudioBufferSourceNode>());

    const cleanup = () => {
        console.log("Cleaning up resources...");
        if (pollingRef.current) clearTimeout(pollingRef.current);
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        if (scriptProcessorRef.current) {
            scriptProcessorRef.current.disconnect();
            scriptProcessorRef.current = null;
        }
        if (mediaStreamSourceRef.current) {
            mediaStreamSourceRef.current.disconnect();
            mediaStreamSourceRef.current = null;
        }
        if (inputAudioContextRef.current && inputAudioContextRef.current.state !== 'closed') {
            inputAudioContextRef.current.close();
        }
        if (outputAudioContextRef.current && outputAudioContextRef.current.state !== 'closed') {
            outputAudioContextRef.current.close();
        }
        sessionPromiseRef.current = null;
        setStatus('idle');
    };

    // FIX: Replaced NodeJS.Timeout with number for browser compatibility as setTimeout returns a number.
    const pollingRef = useRef<number>();

    useEffect(() => {
        return () => cleanup();
    }, []);

    const handleStop = async () => {
        if (sessionPromiseRef.current) {
            const session = await sessionPromiseRef.current;
            session.close();
        }
        cleanup();
    };

    const handleStart = async () => {
        setStatus('connecting');
        setTranscription({ user: '', model: '' });

        try {
            if (!process.env.NEXT_PUBLIC_API_KEY) {
                throw new Error("API Key is not configured. Please set NEXT_PUBLIC_API_KEY environment variable.");
            }
            const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_API_KEY });
            
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            streamRef.current = stream;

            // FIX: Cast window to `any` to access the legacy `webkitAudioContext` property without TypeScript errors.
            inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            nextStartTimeRef.current = 0;

            sessionPromiseRef.current = ai.live.connect({
                model: 'gemini-2.5-flash-native-audio-preview-09-2025',
                config: {
                    responseModalities: [Modality.AUDIO],
                    inputAudioTranscription: {},
                    outputAudioTranscription: {},
                },
                callbacks: {
                    onopen: () => {
                        setStatus('listening');
                        const source = inputAudioContextRef.current!.createMediaStreamSource(stream);
                        mediaStreamSourceRef.current = source;
                        
                        const scriptProcessor = inputAudioContextRef.current!.createScriptProcessor(4096, 1, 1);
                        scriptProcessorRef.current = scriptProcessor;

                        scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
                            const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                            const pcmBlob: Blob = {
                                data: encode(new Int16Array(inputData.map(f => f * 32768)).buffer),
                                mimeType: 'audio/pcm;rate=16000',
                            };
                            sessionPromiseRef.current?.then((session) => {
                                session.sendRealtimeInput({ media: pcmBlob });
                            });
                        };
                        source.connect(scriptProcessor);
                        scriptProcessor.connect(inputAudioContextRef.current!.destination);
                    },
                    onmessage: async (message: LiveServerMessage) => {
                        // Handle transcriptions
                        if (message.serverContent?.inputTranscription) {
                            setTranscription(prev => ({ ...prev, user: prev.user + message.serverContent!.inputTranscription!.text }));
                        }
                        if (message.serverContent?.outputTranscription) {
                             setTranscription(prev => ({ ...prev, model: prev.model + message.serverContent!.outputTranscription!.text }));
                        }
                        if (message.serverContent?.turnComplete) {
                            setTranscription({ user: '', model: '' }); // Reset for next turn
                        }

                        // Handle audio
                        const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
                        if (audioData) {
                            const outputCtx = outputAudioContextRef.current!;
                            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
                            const audioBuffer = await decodeAudioData(decode(audioData), outputCtx, 24000, 1);
                            
                            const source = outputCtx.createBufferSource();
                            source.buffer = audioBuffer;
                            source.connect(outputCtx.destination);
                            
                            source.addEventListener('ended', () => {
                                audioSourcesRef.current.delete(source);
                            });
                            
                            source.start(nextStartTimeRef.current);
                            nextStartTimeRef.current += audioBuffer.duration;
                            audioSourcesRef.current.add(source);
                        }

                        if (message.serverContent?.interrupted) {
                            for (const source of audioSourcesRef.current.values()) {
                                source.stop();
                            }
                            audioSourcesRef.current.clear();
                            nextStartTimeRef.current = 0;
                        }
                    },
                    onerror: (e: ErrorEvent) => {
                        console.error("Live session error:", e);
                        toast({ title: "Error", description: dict.status_error, variant: 'destructive' });
                        setStatus('error');
                        cleanup();
                    },
                    onclose: (e: CloseEvent) => {
                        console.log("Live session closed");
                        cleanup();
                    },
                }
            });

        } catch (error: any) {
            console.error("Failed to start conversation:", error);
            toast({ title: commonDict.error_title, description: error.message || commonDict.error_message, variant: 'destructive' });
            setStatus('error');
            cleanup();
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>{dict.title}</CardTitle>
                <CardDescription>{dict.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center gap-6 p-8 border rounded-lg bg-secondary">
                    {status === 'idle' && <MicOff className="h-16 w-16 text-muted-foreground" />}
                    {status === 'connecting' && <LoaderCircle className="h-16 w-16 text-primary animate-spin" />}
                    {status === 'listening' && <Rss className="h-16 w-16 text-green-500 animate-pulse" />}
                    {status === 'error' && <MicOff className="h-16 w-16 text-destructive" />}

                    <p className="font-medium">
                        {status === 'idle' && "Presiona para empezar"}
                        {status === 'connecting' && dict.status_connecting}
                        {status === 'listening' && dict.status_listening}
                        {status === 'error' && dict.status_error}
                    </p>

                    {status === 'idle' || status === 'error' ? (
                        <Button onClick={handleStart} className="w-full max-w-xs">
                            <Mic className="mr-2 h-4 w-4" />
                            {dict.start_button}
                        </Button>
                    ) : (
                        <Button onClick={handleStop} variant="destructive" className="w-full max-w-xs">
                            <MicOff className="mr-2 h-4 w-4" />
                            {dict.stop_button}
                        </Button>
                    )}
                </div>
                {status === 'listening' && (
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label>Tú:</Label>
                            <p className="p-2 min-h-12 border rounded bg-secondary text-sm">{transcription.user || '...'}</p>
                        </div>
                        <div>
                            <Label>AI:</Label>
                            <p className="p-2 min-h-12 border rounded bg-secondary text-sm">{transcription.model || '...'}</p>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}