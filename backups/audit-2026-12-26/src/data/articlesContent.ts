import { ARTICLES_CONTENT_PART_1 } from './articlesContentPart1';
import { ARTICLES_CONTENT_PART_2 } from './articlesContentPart2';
import type { ArticleFullContent } from './articleTypes';

export type {
  ArticleComparisonTable,
  ArticleFullContent,
  ArticleInlineImage,
  ArticleInternalLink,
  ArticleSection,
  ArticleStep,
  ArticleSubsection,
} from './articleTypes';

export const ARTICLES_CONTENT: Record<string, ArticleFullContent> = {
  ...ARTICLES_CONTENT_PART_1,
  ...ARTICLES_CONTENT_PART_2,
};

export function getArticleContentBySlug(slug: string): ArticleFullContent | null {
  return ARTICLES_CONTENT[slug] ?? null;
}

export function countWords(text: string): number {
  return text
    .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function countArticleWords(content: ArticleFullContent): number {
  const parts: string[] = [
    content.directAnswer,
    ...content.keyTakeaways,
    ...content.sections.flatMap((sec) => [
      sec.heading,
      ...sec.paragraphs,
      ...(sec.bullets ?? []),
      ...(sec.subsections ?? []).flatMap((sub) => [
        sub.heading,
        ...sub.paragraphs,
        ...(sub.bullets ?? []),
      ]),
    ]),
    content.comparisonTable.caption,
    ...content.comparisonTable.headers,
    ...content.comparisonTable.rows.flat(),
    content.stepsTitle,
    ...content.steps.flatMap((step) => [step.title, step.detail]),
    ...content.images.map((img) => img.caption),
    ...content.internalLinks.flatMap((link) => [link.label, link.note]),
  ];
  return countWords(parts.join(' '));
}
