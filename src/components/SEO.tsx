import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  keywords?: string;
}

export const SEO = ({
  title = "Bulut Hamali, PhD | Bioinformatics Scientist",
  description = "Computational biologist with a PhD in Biochemistry. Single-cell and genomic data analysis, and reproducible Nextflow pipelines on AWS.",
  canonical = "https://buluthamali.com",
  ogImage = "https://buluthamali.com/lovable-uploads/8c42eaae-f199-448f-a1f3-675e636cb3ed.png",
  ogType = "website",
  keywords = "Bulut Hamali, bioinformatics, bioinformatics scientist, computational biology, single-cell RNA-seq, genomics, variant calling, Nextflow, Scanpy, Seurat, R, Python, PhD biochemistry, former Nextflow Ambassador, AWS, Terraform, cloud engineering, data engineering, machine learning, AWS Certified"
}: SEOProps) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonical} />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="Bulut Hamali Portfolio" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
};
