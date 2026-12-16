import { defaultArticleState } from '@/constants/articleProps';
import { clsx } from 'clsx';
import { useState } from 'react';

import { ArticleParamsForm } from '@components/article-params-form';

import { Article } from '../article/Article';

import type { ArticleStateType } from '@/constants/articleProps';
import type { CSSProperties } from 'react';

import styles from './index.module.scss';

type ArticleStyles = CSSProperties & {
  '--font-family': string;
  '--font-size': string;
  '--font-color': string;
  '--container-width': string;
  '--bg-color': string;
};

const getArticleStyles = (state: ArticleStateType): ArticleStyles => ({
  '--font-family': state.fontFamilyOption.value,
  '--font-size': state.fontSizeOption.value,
  '--font-color': state.fontColor.value,
  '--container-width': state.contentWidth.value,
  '--bg-color': state.backgroundColor.value,
});

export const App = (): React.JSX.Element => {
  const [articleState, setArticleState] =
    useState<ArticleStateType>(defaultArticleState);

  return (
    <main className={clsx(styles.main)} style={getArticleStyles(articleState)}>
      <ArticleParamsForm articleState={articleState} onApply={setArticleState} />
      <Article />
    </main>
  );
};
