import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
}

export const SEO = ({
  title = "EduVerse - Interactive Learning Experience Portal",
  description = "Explore Science, Technology, Space, History, and Engineering through beautifully crafted interactive learning modules. Your gateway to knowledge.",
  keywords = "education, learning, science, technology, space, history, engineering, interactive learning, online education"
}: SEOProps) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};
