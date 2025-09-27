import { ArticlesContainer } from "@/components/feat/articles";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { BookOpen, Code, TrendingUp, ArrowRight, Sparkles } from 'lucide-react';

export function HomePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
            <div className="container mx-auto px-4 py-16 max-w-6xl">
                {/* Hero Section */}
                <section className="text-center mb-20">
                    <div className="mb-6">
                        <Badge variant="outline" className="mb-4 px-3 py-1 text-sm font-medium border-blue-200 text-blue-700">
                            <Sparkles className="w-4 h-4 mr-2" />
                            Developer Hub
                        </Badge>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-700 bg-clip-text text-transparent mb-6 leading-tight">
                        Blog Dev Terkini
                    </h1>

                    <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                        Temukan artikel terbaik seputar pengembangan web, tips & trik, dan teknologi terkini untuk mengasah skill development Anda.
                    </p>

                    <div className="flex flex-wrap gap-3 justify-center mb-8">
                        <Badge variant="secondary" className="px-3 py-1">
                            <Code className="w-3 h-3 mr-1" />
                            Web Development
                        </Badge>
                        <Badge variant="secondary" className="px-3 py-1">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            Latest Tech
                        </Badge>
                        <Badge variant="secondary" className="px-3 py-1">
                            <BookOpen className="w-3 h-3 mr-1" />
                            Tutorials
                        </Badge>
                    </div>

                    <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                        Mulai Membaca
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                </section>

                <Separator className="my-12" />

                {/* Articles Section */}
                <section>
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                                Artikel Terbaru
                            </h2>
                            <p className="text-muted-foreground">
                                Koleksi artikel pilihan yang selalu update setiap minggu
                            </p>
                        </div>

                        <Button variant="outline" className="hidden md:flex items-center hover:bg-blue-50 hover:border-blue-300 transition-colors">
                            Lihat Semua
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </div>

                    <ArticlesContainer />

                    {/* Mobile View All Button */}
                    <div className="mt-8 text-center md:hidden">
                        <Button variant="outline" className="w-full hover:bg-blue-50 hover:border-blue-300 transition-colors">
                            Lihat Semua Artikel
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </div>
                </section>
            </div>
        </div>
    );
}