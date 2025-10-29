'use client';

// FIX: Added 'React' default import to use the 'React' namespace for types like React.FormEvent.
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { useToast } from "../ui/use-toast";
import { LoaderCircle, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

export function ImageGenerator({ dict, commonDict }: { dict: any, commonDict: any }) {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        setIsLoading(true);
        setGeneratedImage(null);

        try {
            const response = await fetch('/api/ai/generate-image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt }),
            });

            if (!response.ok) {
                throw new Error('Failed to generate image');
            }

            const data = await response.json();
            setGeneratedImage(data.image);

        } catch (error) {
            toast({
                title: commonDict.error_title,
                description: commonDict.error_message,
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>{dict.title}</CardTitle>
                <CardDescription>{dict.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="grid gap-6">
                    <div className="grid gap-2">
                        <Label htmlFor="prompt">{dict.title}</Label>
                        <Textarea
                            id="prompt"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder={dict.placeholder}
                            rows={3}
                            disabled={isLoading}
                        />
                    </div>
                    <Button type="submit" disabled={isLoading}>
                        {isLoading && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
                        {isLoading ? dict.generating : dict.button}
                    </Button>
                </form>

                <div className="mt-6">
                    <div className="aspect-square w-full rounded-md border border-dashed flex items-center justify-center bg-secondary">
                        {isLoading ? (
                            <LoaderCircle className="h-12 w-12 animate-spin text-muted-foreground" />
                        ) : generatedImage ? (
                            <Image
                                src={`data:image/jpeg;base64,${generatedImage}`}
                                alt="Generated image"
                                width={512}
                                height={512}
                                className="object-contain rounded-md"
                            />
                        ) : (
                            <div className="text-center text-muted-foreground">
                                <ImageIcon className="mx-auto h-12 w-12" />
                                <p>La imagen generada aparecerá aquí</p>
                            </div>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}