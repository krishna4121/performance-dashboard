'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Button as UIButton } from '@/components/ui/button';
import { Card as UICard } from '@/components/ui/card';
import { Activity, Zap, Gauge, TrendingUp, Layers, BarChart3 } from 'lucide-react';

type ButtonSize = 'sm' | 'default' | 'lg' | 'icon';
type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: ButtonSize;
  variant?: ButtonVariant;
  asChild?: boolean;
  className?: string;
  children?: React.ReactNode;
};

const Button = UIButton as React.ForwardRefExoticComponent<
  ButtonProps & React.RefAttributes<HTMLButtonElement>
>;

type DivProps = React.HTMLAttributes<HTMLDivElement> & {
  className?: string;
  children?: React.ReactNode;
};

const Card = UICard as React.ForwardRefExoticComponent<
  DivProps & React.RefAttributes<HTMLDivElement>
>;

export default function HomePage() {
  const router = useRouter();

  const features = [
    {
      icon: Zap,
      title: '60 FPS Performance',
      description: 'Silky smooth rendering of 10,000+ data points in real-time',
    },
    {
      icon: Layers,
      title: 'Multiple Chart Types',
      description: 'Line, Bar, Scatter, and Heatmap visualizations',
    },
    {
      icon: Activity,
      title: 'Real-time Updates',
      description: 'Live data streaming every 100ms without frame drops',
    },
    {
      icon: Gauge,
      title: 'Performance Monitoring',
      description: 'Track FPS, memory usage, and render times',
    },
    {
      icon: TrendingUp,
      title: 'Data Aggregation',
      description: 'Group data by 1min, 5min, or 1hour periods',
    },
    {
      icon: BarChart3,
      title: 'Virtual Scrolling',
      description: 'Handle massive datasets efficiently',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
            <Activity className="w-4 h-4" />
            <span className="text-sm font-semibold">Next.js 14 + TypeScript + Canvas</span>
          </div>
          
          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            High-Performance
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Real-Time Dashboard
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Experience blazing-fast data visualization with 10,000+ data points rendered at 60fps.
            Built from scratch using Canvas API, React optimization patterns, and modern Next.js features.
          </p>

          <div className="flex gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => router.push('/dashboard')}
              className="text-lg px-8 py-6"
            >
              Launch Dashboard
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => window.open('https://github.com', '_blank')}
              className="text-lg px-8 py-6"
            >
              View Source
            </Button>
          </div>
        </div>

        {/* Performance Metrics */}
        <Card className="p-8 mb-16 bg-white/80 backdrop-blur">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">60 FPS</div>
              <div className="text-sm text-gray-600">Smooth Rendering</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">&lt;100ms</div>
              <div className="text-sm text-gray-600">Response Time</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">50K+</div>
              <div className="text-sm text-gray-600">Data Points</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">0</div>
              <div className="text-sm text-gray-600">External Libraries</div>
            </div>
          </div>
        </Card>

        {/* Features Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Advanced Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <Icon className="w-10 h-10 text-blue-600 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Technical Highlights */}
        <Card className="p-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <h2 className="text-3xl font-bold mb-6">Technical Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2 text-blue-100">React Optimization</h3>
              <ul className="space-y-1 text-blue-50">
                <li>• React.memo for expensive components</li>
                <li>• useMemo/useCallback for computations</li>
                <li>• useTransition for non-blocking updates</li>
                <li>• Custom hooks for performance monitoring</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-blue-100">Canvas Integration</h3>
              <ul className="space-y-1 text-blue-50">
                <li>• RequestAnimationFrame optimization</li>
                <li>• Efficient rendering pipeline</li>
                <li>• LTTB downsampling algorithm</li>
                <li>• Memory leak prevention</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-blue-100">Next.js App Router</h3>
              <ul className="space-y-1 text-blue-50">
                <li>• Server Components for static content</li>
                <li>• Client Components for interactivity</li>
                <li>• API Routes for data generation</li>
                <li>• TypeScript for type safety</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-blue-100">Data Management</h3>
              <ul className="space-y-1 text-blue-50">
                <li>• Real-time streaming simulation</li>
                <li>• Time-based aggregation</li>
                <li>• Virtual scrolling for large lists</li>
                <li>• Realistic data with anomalies</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
