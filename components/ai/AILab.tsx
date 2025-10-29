'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ImageGenerator } from "./ImageGenerator";
import { ImageEditor } from "./ImageEditor";
import { VideoGenerator } from "./VideoGenerator";
import { LiveConversation } from "./LiveConversation";
import { GroundedSearch } from "./GroundedSearch";

export function AILab({ dict }: { dict: any }) {
    return (
        <Tabs defaultValue="image-generation" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
                <TabsTrigger value="image-generation">{dict.image_generation.tab_title}</TabsTrigger>
                <TabsTrigger value="image-editor">{dict.image_editor.tab_title}</TabsTrigger>
                <TabsTrigger value="video-generation">{dict.video_generation.tab_title}</TabsTrigger>
                <TabsTrigger value="live-conversation">{dict.live_conversation.tab_title}</TabsTrigger>
                <TabsTrigger value="grounded-search">{dict.grounded_search.tab_title}</TabsTrigger>
            </TabsList>
            <TabsContent value="image-generation">
                <ImageGenerator dict={dict.image_generation} commonDict={dict.common} />
            </TabsContent>
            <TabsContent value="image-editor">
                <ImageEditor dict={dict.image_editor} commonDict={dict.common} />
            </TabsContent>
            <TabsContent value="video-generation">
                <VideoGenerator dict={dict.video_generation} commonDict={dict.common} />
            </TabsContent>
            <TabsContent value="live-conversation">
                <LiveConversation dict={dict.live_conversation} commonDict={dict.common} />
            </TabsContent>
            <TabsContent value="grounded-search">
                <GroundedSearch dict={dict.grounded_search} commonDict={dict.common} />
            </TabsContent>
        </Tabs>
    )
}
