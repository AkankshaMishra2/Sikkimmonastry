import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageCircle, Send, Bot, User } from "lucide-react";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const AIAssistant = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Namaste! I'm your AI guide to Sikkim's monasteries. How can I help you explore our sacred heritage today?",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");

  const sampleQuestions = [
    "Which monastery is the oldest in Sikkim?",
    "What are the upcoming festivals?",
    "Tell me about Rumtek Monastery",
    "Best time to visit monasteries?",
    "What is the significance of prayer wheels?",
    "How to participate in morning prayers?",
  ];

  const responses = {
    "oldest": "Dubdi Monastery, built in 1701, is the oldest monastery in Sikkim. Located in Yuksom, it was established by Lhatsun Chempo and means 'the retreat'.",
    "festivals": "Upcoming festivals include Losar (Tibetan New Year) in February, Buddha Purnima in May, and the sacred Chaam dance at Rumtek in December.",
    "rumtek": "Rumtek Monastery is the largest monastery in Sikkim, known as the 'Dharmachakra Centre'. It houses precious relics and hosts the famous Black Hat ceremony.",
    "time": "The best time to visit is October to December and March to May when the weather is clear and you can enjoy stunning mountain views.",
    "prayer wheels": "Prayer wheels contain mantras that are activated when spun clockwise. Each rotation is believed to spread compassion and purify negative karma.",
    "prayers": "Morning prayers usually begin at 6 AM. Visitors are welcome to observe respectfully. Please dress modestly and maintain silence during ceremonies.",
  };

  const handleSampleQuestion = (question: string) => {
    setInputText(question);
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      isBot: false,
      timestamp: new Date(),
    };

    // Generate bot response
    const lowerText = inputText.toLowerCase();
    let botResponse = "Thank you for your question. Let me help you explore more about Sikkim's monasteries. Each monastery has unique stories and spiritual significance.";

    Object.entries(responses).forEach(([key, response]) => {
      if (lowerText.includes(key)) {
        botResponse = response;
      }
    });

    const botMessage: Message = {
      id: messages.length + 2,
      text: botResponse,
      isBot: true,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage, botMessage]);
    setInputText("");
  };

  return (
    <section className="py-20 bg-gradient-prayer">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-monastery rounded-full mb-6 mandala-glow">
            <MessageCircle className="h-8 w-8 text-prayer-cream" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold sacred-text mb-4">
            AI Cultural Guide
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ask our AI assistant about monastery history, festivals, spiritual practices, and visiting guidelines
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="monastery-card mb-8">
            <CardHeader>
              <CardTitle className="flex items-center sacred-text">
                <Bot className="mr-2 h-5 w-5 text-monastery-gold" />
                Monastery Guide Assistant
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-sm px-4 py-3 rounded-lg ${
                        message.isBot
                          ? "bg-monastery-saffron/10 text-monastery-maroon"
                          : "bg-monastery-maroon text-prayer-cream"
                      }`}
                    >
                      <div className="flex items-start space-x-2">
                        {message.isBot ? (
                          <Bot className="h-4 w-4 mt-0.5 text-monastery-gold" />
                        ) : (
                          <User className="h-4 w-4 mt-0.5" />
                        )}
                        <p className="text-sm">{message.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex space-x-2">
                <Input
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask about monasteries, festivals, or spiritual practices..."
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage} className="btn-monastery">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sampleQuestions.map((question, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-auto p-4 text-left justify-start hover:bg-monastery-saffron/10 hover:border-monastery-gold/30 transition-all"
                onClick={() => handleSampleQuestion(question)}
              >
                <MessageCircle className="mr-2 h-4 w-4 text-monastery-gold flex-shrink-0" />
                <span className="text-sm">{question}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAssistant;