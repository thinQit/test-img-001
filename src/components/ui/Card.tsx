import type { HTMLAttributes, PropsWithChildren } from 'react';

const cn = (...classes: Array<string | undefined | null | false>) =>
  classes.filter(Boolean).join(' ');

type CardProps = HTMLAttributes<HTMLDivElement>;

type CardSectionProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>>;

export default function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn('rounded-2xl border border-border bg-background p-6 shadow-sm', className)}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: CardSectionProps) {
  return <div className={cn('space-y-3', className)} {...props} />;
}

export function CardContent({ className, ...props }: CardSectionProps) {
  return <div className={cn('mt-4', className)} {...props} />;
}

export function CardFooter({ className, ...props }: CardSectionProps) {
  return <div className={cn('mt-6', className)} {...props} />;
}
