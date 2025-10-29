'use client';

// FIX: Added 'React' default import to use the 'React' namespace for types like React.FormEvent.
import React, { useState, useCallback, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useToast } from "../ui/use-toast";
import { LoaderCircle, Video, UploadCloud } from "lucide-react";
import Image from "next/image";
import { useDropzone } from 'react-dropzone';
import { blobToBase64 } from "@/lib/utils";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Progress } from "../ui/progress";

// Declare aistudio object for TypeScript
// FIX: Replaced inline type with a named interface to avoid declaration conflicts with other global type definitions for 'aistudio'.
interface AIStudio {
  hasSelectedApiKey: () => Promise<boolean>;
  openSelectKey: () => Promise<void>;
}
declare global {
  interface Window {
    aistudio: AIStudio;
  }
}

export function VideoGenerator({ dict, commonDict }: { dict: any, commonDict: any }) {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');
    const [image, setImage] = useState<{ file: File, preview: string } | null>(null);
    const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
    const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
    const [hasApiKey, setHasApiKey] = useState(false);
    const [isCheckingApiKey, setIsCheckingApiKey] = useState(true);
    // FIX: Replaced NodeJS.Timeout with ReturnType<typeof setInterval> for browser compatibility.
    const pollingRef = useRef<ReturnType<typeof setInterval>>();
    const { toast } = useToast();

    const checkApiKey = useCallback(async () => {
        setIsCheckingApiKey(true);
        try {
            const hasKey = await window.aistudio.hasSelectedApiKey();
            setHasApiKey(hasKey);
        } catch (e) {
            console.error("aistudio not available", e);
            setHasApiKey(false); // Assume no if aistudio is not there
        } finally {
            setIsCheckingApiKey(false);
        }
    }, []);

    useEffect(() => {
        checkApiKey();
        return () => {
            if (pollingRef.current) {
                clearInterval(pollingRef.current);
            }
        };
    }, [checkApiKey]);

    const handleSelectKey = async () => {
        await window.aistudio.openSelectKey();
        // Assume success and re-check to update UI
        await checkApiKey();
        // A small delay might be needed for the key to be available
        setTimeout(() => checkApiKey(), 1000);
    };

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0];
        if (file) {
            setImage({
                file,
                preview: URL.createObjectURL(file)
            });
            setGeneratedVideo(null);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'image/*': ['.jpeg', '.png', '.jpg', '.webp'] },
        multiple: false
    });

    const pollOperation = (operation: any) => {
        pollingRef.current = setInterval(async () => {
            try {
                setStatusMessage(dict.status_checking);
                const response = await fetch('/api/ai/get-video-operation', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ operation }),
                });
                const updatedOperation = await response.json();

                if (updatedOperation.done) {
                    clearInterval(pollingRef.current);
                    const videoUri = updatedOperation.response?.generatedVideos?.[0]?.video?.uri;
                    if (videoUri) {
                        setGeneratedVideo(`/api/ai/proxy-video?uri=${encodeURIComponent(videoUri)}`);
                    } else {
                        throw new Error("Video URI not found in operation response.");
                    }
                    setIsLoading(false);
                    setStatusMessage('');
                }
            } catch (error) {
                console.error("Polling error", error);
                toast({ title: commonDict.error_title, description: commonDict.error_message, variant: 'destructive' });
                setIsLoading(false);
                setStatusMessage('');
                clearInterval(pollingRef.current);
            }
        }, 10000);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!image) return;

        setIsLoading(true);
        setGeneratedVideo(null);
        setStatusMessage(dict.generating_message);

        try {
            const base64Image = await blobToBase64(image.file);
            
            const response = await fetch('/api/ai/generate-video', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    prompt,
                    image: base64Image,
                    mimeType: image.file.type,
                    aspectRatio,
                }),
            });

            const data = await response.json();
            
            if (!response.ok) {
                 if (data.isApiKeyError) {
                    setHasApiKey(false); // Reset key state
                }
                throw new Error(data.error || 'Failed to start video generation');
            }
            
            pollOperation(data);

        } catch (error: any) {
            toast({ title: commonDict.error_title, description: error.message || commonDict.error_message, variant: 'destructive' });
            setIsLoading(false);
            setStatusMessage('');
        }
    };
    
    if (isCheckingApiKey) {
        return <div className="flex justify-center items-center p-8"><LoaderCircle className="h-8 w-8 animate-spin" /></div>;
    }

    if (!hasApiKey) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>{dict.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                    <p className="mb-4">{dict.api_key_prompt}</p>
                    <Button onClick={handleSelectKey}>{dict.select_api_key_button}</Button>
                    <p className="text-sm text-muted-foreground mt-4">
                        <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline">
                            {dict.billing_link_text}
                        </a>
                    </p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>{dict.title}</CardTitle>
                <CardDescription>{dict.description}</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div {...getRootProps()} className="aspect-video w-full rounded-md border border-dashed flex flex-col items-center justify-center bg-secondary cursor-pointer hover:border-primary transition-colors">
                        <input {...getInputProps()} />
                        {image ? (
                             <Image
                                src={image.preview}
                                alt="Uploaded image"
                                width={512}
                                height={288}
                                className="object-contain rounded-md"
                            />
                        ) : (
                            <div className="text-center text-muted-foreground p-4">
                                <UploadCloud className="mx-auto h-12 w-12" />
                                <p>{isDragActive ? "Suelta la imagen aquí" : dict.upload_prompt}</p>
                            </div>
                        )}
                    </div>
                     <div className="aspect-video w-full rounded-md border border-dashed flex items-center justify-center bg-secondary">
                         {isLoading ? (
                            <div className="text-center text-muted-foreground p-4 w-full">
                                <LoaderCircle className="mx-auto h-12 w-12 animate-spin" />
                                <p className="mt-4">{statusMessage}</p>
                                <Progress value={undefined} className="mt-2 animate-pulse" />
                            </div>
                        ) : generatedVideo ? (
                            <video src={generatedVideo} controls autoPlay loop className="w-full h-full rounded-md" />
                        ) : (
                            <div className="text-center text-muted-foreground">
                                <Video className="mx-auto h-12 w-12" />
                                <p>El video generado aparecerá aquí</p>
                            </div>
                        )}
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="grid gap-6 mt-6">
                    <div className="grid gap-2">
                        <Label htmlFor="video-prompt">{dict.prompt_placeholder}</Label>
                        <Input
                            id="video-prompt"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder={dict.prompt_placeholder}
                            disabled={isLoading || !image}
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label>{dict.aspect_ratio}</Label>
                        <RadioGroup defaultValue="16:9" value={aspectRatio} onValueChange={(v: '16:9' | '9:16') => setAspectRatio(v)} className="flex gap-4">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="16:9" id="r1" />
                                <Label htmlFor="r1">16:9 (Paisaje)</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="9:16" id="r2" />
                                <Label htmlFor="r2">9:16 (Retrato)</Label>
                            </div>
                        </RadioGroup>
                    </div>

                    <Button type="submit" disabled={isLoading || !image}>
                        {isLoading && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
                        {isLoading ? dict.generating : dict.button}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}