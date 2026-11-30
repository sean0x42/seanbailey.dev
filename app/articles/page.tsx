import type { FC } from "react";
import { Container } from "@sean0x42/koi/layout";
import { ArticleCards } from "@/components/ArticleCards";
import { formatArticleDate, getArticles } from "@/lib/articles";

const ArticlesPage: FC = () => {
  const articles = getArticles();

  return (
    <Container>
      <ArticleCards
        articles={articles.map((article) => ({
          ...article,
          date: formatArticleDate(article.date),
          rawDate: article.date ?? "",
        }))}
      />
    </Container>
  );
};

export default ArticlesPage;
