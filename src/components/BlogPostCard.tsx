import { Calendar, Clock, ExternalLink } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import type { BlogPost } from "@/types/BlogPost";

export function BlogPostCard({ post }: { post: BlogPost }) {
    return (
        <Card className="hover:shadow-lg transition-shadow bg-gradient-to-br from-white to-[#B6CACA]">
            <CardHeader className="pb-4">
                <div className="flex justify-between items-start gap-3 sm:gap-4">
                    <div className="flex-1 min-w-0">
                        <CardTitle className="text-lg sm:text-xl mb-2">
                            <a
                                href={post.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-primary transition-colors flex items-start gap-2 leading-tight"
                            >
                                <span className="flex-1">{post.title}</span>
                                <ExternalLink className="h-4 w-4 flex-shrink-0 mt-0.5" />
                            </a>
                        </CardTitle>
                        <CardDescription className="text-sm sm:text-base leading-relaxed">
                            {post.description}
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="pt-0">
                <div className="flex flex-col gap-3 sm:gap-4">
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {post.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                            </Badge>
                        ))}
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {post.readTime}
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}