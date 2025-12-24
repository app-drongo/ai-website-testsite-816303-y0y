'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Play, CheckCircle, Zap, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  headline: 'Build. Test. Deploy. Repeat.',
  subheadline:
    'TestSite streamlines your development workflow with powerful testing tools that integrate seamlessly into your existing pipeline.',
  description:
    'From unit tests to end-to-end automation, our platform provides the reliability and performance metrics you need to ship with confidence.',
  primaryCtaText: 'Start Testing Now',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  badgeText: 'Developer-First Platform',
  features: ['99.9% Uptime Guarantee', 'Sub-second Test Execution', 'Enterprise Security'],
  statsLabel: 'Trusted by 10,000+ developers',
  codeSnippet: 'npm install testsite-cli',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    setIsVisible(true);

    // Typing animation for code snippet
    const text = config.codeSnippet;
    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length) {
        setTypedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [config.codeSnippet]);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="hero"
      className="bg-background text-foreground min-h-screen flex items-center py-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            {/* Badge */}
            <div
              className={`mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <Badge
                variant="secondary"
                className="bg-primary/10 text-primary border-primary/20 px-4 py-2"
              >
                <Zap className="w-4 h-4 mr-2" />
                <span data-editable="badgeText">{config.badgeText}</span>
              </Badge>
            </div>

            {/* Headline */}
            <h1
              className={`text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <span
                data-editable="headline"
                className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent"
              >
                {config.headline}
              </span>
            </h1>

            {/* Subheadline */}
            <p
              className={`text-xl sm:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <span data-editable="subheadline">{config.subheadline}</span>
            </p>

            {/* Description */}
            <p
              className={`text-lg text-muted-foreground mb-12 max-w-3xl mx-auto transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <span data-editable="description">{config.description}</span>
            </p>

            {/* CTAs */}
            <div
              className={`flex flex-col sm:flex-row gap-4 justify-center mb-16 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <Button
                size="lg"
                onClick={handlePrimaryClick}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg"
              >
                <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg"
              >
                <Play className="w-5 h-5 mr-2" />
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Features Grid */}
          <div
            className={`grid md:grid-cols-2 gap-8 mb-16 transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            {/* Features List */}
            <Card className="bg-card text-card-foreground border-border">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Shield className="w-6 h-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Enterprise Ready</h3>
                </div>
                <ul className="space-y-4">
                  {config.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                      <span data-editable={`features[${idx}]`} className="text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Code Demo */}
            <Card className="bg-muted text-muted-foreground border-border">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-destructive"></div>
                    <div className="w-3 h-3 rounded-full bg-accent"></div>
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                  </div>
                  <span className="ml-4 text-sm font-mono">terminal</span>
                </div>
                <div className="bg-background text-foreground p-4 rounded-lg font-mono text-sm">
                  <div className="text-primary">
                    $ <span className="text-foreground">{typedText}</span>
                    <span className="animate-pulse">|</span>
                  </div>
                  <div className="text-muted-foreground mt-2">✓ Installation complete</div>
                  <div className="text-muted-foreground">✓ Ready to test</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stats */}
          <div
            className={`text-center transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <p className="text-muted-foreground">
              <span data-editable="statsLabel">{config.statsLabel}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
