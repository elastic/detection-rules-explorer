import { UseEuiTheme } from '@elastic/eui';
import { css } from '@emotion/react';

export const rulePanelStyles = (euiTheme: UseEuiTheme['euiTheme']) => ({
  item: css`
    min-width: 350px;
    min-height: 150px;
  `,
  badge: css`
    margin-top: 4px;
  `,
  link: css`
    color: ${euiTheme.colors.textParagraph};
    font-weight: ${euiTheme.font.weight.medium};
    text-align: center;

    &:hover,
    &:focus-visible {
      text-decoration: underline;
    }
  `,
});
