import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface NewsCardProps {
  image: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  href: string;
}

const NewsCard = ({ image, title, excerpt, date, category, href }: NewsCardProps) => {
  return (
    <Card className="hover-lift border-0 shadow-lg overflow-hidden">
      <div className="relative h-48">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-climate-green text-white px-3 py-1 text-xs font-medium rounded-full">
            {category}
          </span>
        </div>
      </div>
      <CardContent className="p-6">
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <Calendar size={14} className="mr-1" />
          {date}
        </div>
        <h3 className="text-lg font-heading font-bold text-ocean mb-3 line-clamp-2">
          {title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
          {excerpt}
        </p>
        <Link
          href={href}
          className="inline-flex items-center text-ocean hover:text-ocean/80 font-medium text-sm"
        >
          Read More
          <ArrowRight size={14} className="ml-1" />
        </Link>
      </CardContent>
    </Card>
  );
};

const NewsInsights = () => {
  const articles = [
    {
      image: "https://images.pexels.com/photos/60013/desert-drought-dehydrated-clay-60013.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "New Climate Data Shows Accelerating Temperature Trends",
      excerpt: "Our latest AI analysis reveals concerning patterns in global temperature data, with implications for agricultural planning and water resource management.",
      date: "November 15, 2024",
      category: "Research",
      href: "/research/temperature-trends-2024"
    },
    {
      image: "https://images.pexels.com/photos/9324159/pexels-photo-9324159.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Youth Climate Bootcamp Graduates 200 Leaders",
      excerpt: "Our latest cohort of young climate advocates graduated with advanced skills in environmental technology and community organizing.",
      date: "November 12, 2024",
      category: "Programs",
      href: "/news/youth-bootcamp-graduation"
    },
    {
      image: "https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "AI Forest Monitoring Prevents 500 Hectares of Deforestation",
      excerpt: "Our satellite monitoring system successfully identified and helped prevent illegal logging activities in protected rainforest areas.",
      date: "November 10, 2024",
      category: "Impact",
      href: "/news/forest-monitoring-success"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
              Latest News & Insights
            </h2>
            <p className="text-xl text-gray-600">
              Stay updated with our latest research, project outcomes, and climate insights
            </p>
          </div>
          <Button asChild variant="outline" className="mt-4 md:mt-0">
            <Link href="/news">
              View All Articles
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <NewsCard
              key={index}
              image={article.image}
              title={article.title}
              excerpt={article.excerpt}
              date={article.date}
              category={article.category}
              href={article.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsInsights;