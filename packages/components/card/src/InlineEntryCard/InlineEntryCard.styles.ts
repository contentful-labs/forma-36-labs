import { css } from 'emotion';
import tokens from '@contentful/f36-tokens';
import { getEntityStatusStyles } from '@contentful/f36-core';

import type { InlineEntryCardProps } from './InlineEntryCard';

export const getInlineEntryCardStyles = () => {
  return {
    actions: css({
      display: 'flex',
      padding: 0,
      marginLeft: tokens.spacing2Xs,
      minHeight: 'auto',
    }),
    root: ({ status }: { status: InlineEntryCardProps['status'] }) => {
      const statusColors = getEntityStatusStyles({ status });

      return css({
        borderRadius: tokens.borderRadiusSmall,
        overflow: 'hidden',
        display: 'inline-flex',
        width: 'auto',
        verticalAlign: 'middle',
        paddingBottom: 0,
        paddingTop: 0,
        paddingLeft: tokens.spacingS,
        paddingRight: tokens.spacing2Xs,
        position: 'relative',
        '[data-card-part="wrapper"]': {
          display: 'inline-flex',
          flexDirection: 'row-reverse',
        },
        '&::before': {
          backgroundColor: statusColors.color,
          bottom: -1,
          content: '""',
          display: 'block',
          left: -1,
          position: 'absolute',
          top: -1,
          width: `calc(${tokens.spacing2Xs} + 1px)`,
        },
      });
    },
    skeletonBody: css({
      alignSelf: 'center',
      justifySelf: 'start',
    }),
  };
};
