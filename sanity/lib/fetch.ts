import {type QueryParams} from 'next-sanity'
import {client} from './client'

export async function sanityFetch<T>({
  query,
  params = {},
  revalidate = 60,
  tags = [],
}: {
  query: string
  params?: QueryParams
  revalidate?: number | false
  tags?: string[]
}): Promise<T> {
  const isDev = process.env.NODE_ENV === "development"
  const token = process.env.SANITY_WRITE_TOKEN
  const previewDrafts =
    isDev && process.env.SANITY_PREVIEW_DRAFTS === "true" && !!token

  return client
    .withConfig(
      previewDrafts
        ? {useCdn: false, token, perspective: "drafts"}
        : {useCdn: !isDev},
    )
    .fetch<T>(query, params, {
    next: {
      revalidate: isDev ? 0 : revalidate,
      tags,
    },
  })
}
