/**
 * components/ui/Wordmark.jsx
 *
 * "TAMAGNO ROY" in a red box, the site's logo. Sizes: 'sm' (navigation),
 * 'hero' (page title) and 'intro' (title sequence). Two wordmarks that share a
 * layoutId morph into each other, which is how the intro logo lands in the hero.
 *
 * `textStyle` and `textClassName` style the letters on their own. The intro
 * uses them to play a film reel inside the letters, like a studio logo.
 */
import { motion } from 'motion/react';

export default function Wordmark({
  as = 'span',
  size = 'sm',
  shine = false,
  className = '',
  textClassName = '',
  textStyle,
  ...rest
}) {
  const Tag = motion[as];
  return (
    <Tag className={`wordmark wordmark--${size} ${shine ? 'wordmark--shine' : ''} ${className}`} {...rest}>
      <span className={`wordmark-text ${textClassName}`} style={textStyle}>
        Tamagno Roy
      </span>
    </Tag>
  );
}
