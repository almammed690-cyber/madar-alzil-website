export interface ArticleSubsection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subsections?: ArticleSubsection[];
}

export interface ArticleComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleStep {
  title: string;
  detail: string;
}

export interface ArticleInlineImage {
  url: string;
  alt: string;
  caption: string;
}

export interface ArticleInternalLink {
  label: string;
  path: string;
  note: string;
}

export interface ArticleFullContent {
  slug: string;
  directAnswer: string;
  keyTakeaways: string[];
  sections: ArticleSection[];
  comparisonTable: ArticleComparisonTable;
  stepsTitle: string;
  steps: ArticleStep[];
  images: [ArticleInlineImage, ArticleInlineImage, ArticleInlineImage];
  internalLinks: ArticleInternalLink[];
}
