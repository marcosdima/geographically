import { AnimadoView } from 'alambre';
import type { DefaultReact } from 'alambre';

export default ({ children, style, ...props }: DefaultReact.ViewProps) => {
  return (
    <AnimadoView
      style={[{ backgroundColor: 'transparent' }, style]}
      {...props}
    >
      {children}
    </AnimadoView>
  );
};
