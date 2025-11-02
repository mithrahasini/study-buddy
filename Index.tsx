import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { BookOpen, Sparkles, MessageCircle, Heart, CheckCircle, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const [activeTab, setActiveTab] = useState<"tools" | "motivation" | "about">("tools");
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleToolAction = async (type: "summarize" | "grammar" | "explain" | "motivate") => {
    if (!inputText.trim() && type !== "motivate") {
      toast({ title: "Please enter some text", variant: "destructive" });
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const { data, error } = await supabase.functions.invoke("study-tools", {
        body: { type, text: type === "motivate" ? "Generate a motivational quote for studying" : inputText },
      });

      if (error) throw error;

      setResult(data.result);
      toast({ title: "Success!", description: "Your request has been processed." });
    } catch (error: any) {
      console.error("Error:", error);
      toast({
        title: "Oops!",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/20 py-16 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_hsl(270_70%_85%_/_0.3),_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_hsl(180_60%_85%_/_0.3),_transparent_50%)]" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block animate-float mb-6">
            <BookOpen className="w-16 h-16 text-primary" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            StudyBuddy ✨
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Your friendly AI-powered study companion! Get help with notes, grammar, tough concepts, and daily motivation.
          </p>
          
          {/* Navigation Tabs */}
          <div className="flex gap-3 justify-center flex-wrap">
            <Button
              onClick={() => setActiveTab("tools")}
              variant={activeTab === "tools" ? "default" : "outline"}
              className="rounded-full px-6"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Study Tools
            </Button>
            <Button
              onClick={() => setActiveTab("motivation")}
              variant={activeTab === "motivation" ? "default" : "outline"}
              className="rounded-full px-6"
            >
              <Heart className="w-4 h-4 mr-2" />
              Daily Motivation
            </Button>
            <Button
              onClick={() => setActiveTab("about")}
              variant={activeTab === "about" ? "default" : "outline"}
              className="rounded-full px-6"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              About Us
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        {activeTab === "tools" && (
          <div className="space-y-8 animate-fade-in">
            {/* Input Area */}
            <Card className="p-6 glass-card border-2">
              <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                <Lightbulb className="w-6 h-6 text-primary" />
                Enter Your Text
              </h2>
              <Textarea
                placeholder="Paste your notes, essay, or question here..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="min-h-[150px] text-base rounded-xl border-2"
              />
            </Card>

            {/* Tool Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card
                className="p-6 glass-card border-2 cursor-pointer group"
                onClick={() => !loading && handleToolAction("summarize")}
              >
                <div className="text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold">Summarize Notes</h3>
                  <p className="text-sm text-muted-foreground">Get a quick summary of your notes</p>
                </div>
              </Card>

              <Card
                className="p-6 glass-card border-2 cursor-pointer group"
                onClick={() => !loading && handleToolAction("grammar")}
              >
                <div className="text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-accent/30 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <CheckCircle className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="font-semibold">Fix Grammar</h3>
                  <p className="text-sm text-muted-foreground">Correct spelling and grammar errors</p>
                </div>
              </Card>

              <Card
                className="p-6 glass-card border-2 cursor-pointer group"
                onClick={() => !loading && handleToolAction("explain")}
              >
                <div className="text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-secondary/50 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <Lightbulb className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <h3 className="font-semibold">Explain Concepts</h3>
                  <p className="text-sm text-muted-foreground">Understand tough topics easily</p>
                </div>
              </Card>

              <Card
                className="p-6 glass-card border-2 cursor-pointer group"
                onClick={() => handleToolAction("motivate")}
              >
                <div className="text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <Sparkles className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold">Get Motivated</h3>
                  <p className="text-sm text-muted-foreground">Receive an inspiring quote</p>
                </div>
              </Card>
            </div>

            {/* Result Display */}
            {(loading || result) && (
              <Card className="p-6 glass-card border-2 animate-scale-in">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Result
                </h3>
                {loading ? (
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary border-t-transparent" />
                    Processing your request...
                  </div>
                ) : (
                  <div className="prose prose-sm max-w-none">
                    <p className="text-base leading-relaxed whitespace-pre-wrap">{result}</p>
                  </div>
                )}
              </Card>
            )}
          </div>
        )}

        {activeTab === "motivation" && (
          <div className="text-center space-y-8 animate-fade-in">
            <Card className="p-10 glass-card border-2 max-w-2xl mx-auto">
              <Heart className="w-12 h-12 text-primary mx-auto mb-6 animate-float" />
              <h2 className="text-3xl font-bold mb-6">Daily Motivation 💪</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Every study session is a step closer to your dreams. You've got this!
              </p>
              <Button
                size="lg"
                onClick={() => handleToolAction("motivate")}
                disabled={loading}
                className="rounded-full px-8"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Get Inspired
              </Button>
              
              {result && (
                <div className="mt-8 p-6 bg-primary/5 rounded-2xl animate-scale-in">
                  <p className="text-lg italic leading-relaxed">"{result}"</p>
                </div>
              )}
            </Card>
          </div>
        )}

        {activeTab === "about" && (
          <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
            <Card className="p-8 glass-card border-2">
              <MessageCircle className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-3xl font-bold mb-4">About StudyBuddy</h2>
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Welcome to StudyBuddy! 👋 We're your friendly AI-powered study companion, designed to make learning easier and more enjoyable.
                </p>
                <p>
                  Whether you need to summarize long notes, fix grammar mistakes, understand tough concepts in simple words, or just need a motivational boost - we've got your back!
                </p>
                <p className="font-semibold text-foreground">
                  Our mission is to help every student succeed by providing smart, accessible study tools that work for you.
                </p>
                <p>
                  Made with 💜 for students everywhere. Happy studying! ✨
                </p>
              </div>
            </Card>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-muted/30 mt-20 py-8 px-4">
        <div className="max-w-4xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2024 StudyBuddy. Made with love for students everywhere 💜</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
