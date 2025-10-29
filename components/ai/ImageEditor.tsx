'use client';

// FIX: Added 'React' default import to use the 'React' namespace for types like React.FormEvent.
import React, { useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { useToast } from "../ui/use-toast";
import { LoaderCircle, Image as ImageIcon, UploadCloud } from "lucide-react";
import Image from "next/image";
import { useDropzone } from 'react-dropzone';
import { blobToBase64 } from "@/lib/utils";

export function ImageEditor({ dict, commonDict }: { dict: any, commonDict: any }) {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [originalImage, setOriginalImage] = useState<{ file: File, preview: string } | null>(null);
    const [editedImage, setEditedImage] = useState<string | null>(null);
    const { toast } = useToast();

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0];
        if (file) {
            setOriginalImage({
                file,
                preview: URL.createObjectURL(file)
            });
            setEditedImage(null);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'image/*': ['.jpeg', '.png', '.jpg', '.webp'] },
        multiple: false
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || !originalImage) return;

        setIsLoading(true);
        setEditedImage(null);

        try {
            const base64Image = await blobToBase64(originalImage.file);
            
            const response = await fetch('/api/ai/edit-image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    prompt,
                    image: base64Image,
                    mimeType: originalImage.file.type,
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to edit image');
            }

            const data = await response.json();
            setEditedImage(data.image);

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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div {...getRootProps()} className="aspect-square w-full rounded-md border border-dashed flex flex-col items-center justify-center bg-secondary cursor-pointer hover:border-primary transition-colors">
                        <input {...getInputProps()} />
                        {originalImage ? (
                             <Image
                                src={originalImage.preview}
                                alt="Original image"
                                width={512}
                                height={512}
                                className="object-contain rounded-md"
                            />
                        ) : (
                            <div className="text-center text-muted-foreground p-4">
                                <UploadCloud className="mx-auto h-12 w-12" />
                                <p>{isDragActive ? "Suelta la imagen aquí" : dict.upload_prompt}</p>
                            </div>
                        )}
                    </div>
                    <div className="aspect-square w-full rounded-md border border-dashed flex items-center justify-center bg-secondary">
                         {isLoading ? (
                            <LoaderCircle className="h-12 w-12 animate-spin text-muted-foreground" />
                        ) : editedImage ? (
                            <Image
                                src={`data:image/jpeg;base64,${editedImage}`}
                                alt="Edited image"
                                width={512}
                                height={512}
                                className="object-contain rounded-md"
                            />
                        ) : (
                            <div className="text-center text-muted-foreground">
                                <ImageIcon className="mx-auto h-12 w-12" />
                                <p>La imagen editada aparecerá aquí</p>
                            </div>
                        )}
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="grid gap-6 mt-6">
                    <div className="grid gap-2">
                        <Label htmlFor="edit-prompt">{dict.edit_placeholder}</Label>
                        <Textarea
                            id="edit-prompt"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder={dict.edit_placeholder}
                            rows={2}
                            disabled={isLoading || !originalImage}
                        />
                    </div>
                    <Button type="submit" disabled={isLoading || !originalImage || !prompt.trim()}>
                        {isLoading && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
                        {isLoading ? dict.editing : dict.button}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}