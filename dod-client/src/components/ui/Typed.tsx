import { useEffect, useState } from 'react'

export interface TypedProps {
  words: readonly string[]
  className?: string
}

export function Typed({ words, className = '' }: TypedProps) {
  const [index, setIndex] = useState<number>(0)
  const [count, setCount] = useState<number>(0)
  const [deleting, setDeleting] = useState<boolean>(false)

  useEffect(() => {
    const word = words[index]
    const done = !deleting && count === word.length
    const id = window.setTimeout(
      () => {
        if (!deleting) {
          if (count < word.length) setCount(count + 1)
          else setDeleting(true)
        } else if (count) {
          setCount(count - 1)
        } else {
          setDeleting(false)
          setIndex((index + 1) % words.length)
        }
      },
      done ? 1500 : deleting ? 22 : 45,
    )
    return () => window.clearTimeout(id)
  }, [count, deleting, index, words])

  return (
    <span className={className}>
      {words[index].slice(0, count)}
      <span className="ml-0.5 inline-block h-[1em] w-0.5 animate-pulse bg-[#F5A623] align-[-.14em]" />
    </span>
  )
}