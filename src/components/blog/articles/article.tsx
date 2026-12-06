import type { Post } from '@/lib/posts'
import Link from 'next/link'
import { Eye } from 'lucide-react'
import Image from 'next/image'
import { Card } from './card'
import '@/styles/blog/article.css'
import { Locale } from '@/i18n-config'
import { blogDateTime, formatBlogDate } from '@/lib/blog-date'

type Props = {
  post: Post
  views: number
  isTopArticle?: boolean
  lang?: Locale
  priority?: boolean
}

export const Article: React.FC<Props> = ({ post, views, isTopArticle, lang, priority }) => {
  const imageSrc = isTopArticle ? (post.heroCard || post.hero) : post.hero
  const aspectRatio = isTopArticle ? '8 / 11' : '15 / 7'
  const postLang = (lang ?? (post.lang as Locale) ?? 'en') as Locale
  const readLabel = postLang === 'es'
    ? `Solo ${post.readTime} min de lectura`
    : `Just ${post.readTime} min read`
  const compactNumberLocale = postLang === 'es' ? 'es-DO' : 'en-US'
  const imageStyles: {} = isTopArticle
    ? { aspectRatio, objectFit: 'cover', height: '100%' }
    : { aspectRatio, objectFit: 'cover', width: '100%' }

  return (
    <Link
      href={`/${lang}/blog/${post?.slug}`}
      className={`bg-gradient-to-br opacity-100 via-zinc-100/10 overflow-hidden relative border rounded-xl hover:bg-zinc-800/10 group hover:border-zinc-200/50 border-zinc-600 lg:hover:transform lg:hover:-translate-y-2 transition-all duration-300 ease-in-out ${
        isTopArticle ? 'relative grid grid-cols-8 h-full' : 'md:gap-0'
      }`}
    >
      <Image
        style={imageStyles}
        className={`squiggle z-50 ${
          isTopArticle ? 'h-full md:h-auto col-span-2' : ''
        } transform transition-transform group-hover:scale-110`}
        src={imageSrc}
        alt={post.title}
        width='360'
        height='192'
        priority={priority}
      />

      <Card className={`${isTopArticle ? 'col-span-6 h-full' : ''}`}>
        <article className={`p-4 md:p-8 h-full flex flex-col ${isTopArticle ? 'col-span-6' : ''}`}>
          <div className='flex justify-between gap-2 items-center'>
            <span className='text-xs duration-1000 text-zinc-300 group-hover:text-zinc-200 group-hover:border-zinc-200 drop-shadow-orange'>
              {post?.date ? (
                <time dateTime={blogDateTime(post.date)}>
                  {formatBlogDate(post.date, postLang, 'long')}
                </time>
              ) : (
                <span>SOON</span>
              )}
            </span>
            <span className='text-zinc-500 text-xs  flex items-center gap-1 group-hover:text-zinc-400'>
              <Eye className='w-4 h-4' />{' '}
              {Intl.NumberFormat(compactNumberLocale, { notation: 'compact' }).format(
                views
              )}
            </span>
          </div>
          <h2 className='z-20 text-xl font-bold duration-1000 lg:text-3xl text-zinc-300 group-hover:text-zinc-100 font-londrina line-clamp-2'>
            {post?.title}
          </h2>
          <p className='z-20 mt-4 text-sm duration-1000 text-zinc-400 group-hover:text-zinc-300 line-clamp-3'>
            {post?.description}
          </p>
          <div className='mt-auto pt-4'>
            <p className='hidden text-zinc-200 group-hover:text-white lg:block'>
              {readLabel} <span aria-hidden='true'>&rarr;</span>
            </p>
          </div>
        </article>
      </Card>
    </Link>
  )
}
