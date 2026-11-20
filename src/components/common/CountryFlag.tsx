import { cn } from 'cn'

type Props = {
  code: string
}

export const CountryFlag = ({ code }: Props) => {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn('fi rounded-xs', `fi-${code.toLowerCase()}`)} />
    </span>
  )
}
