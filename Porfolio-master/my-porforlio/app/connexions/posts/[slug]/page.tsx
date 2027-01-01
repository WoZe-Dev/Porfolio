import { notFound } from 'next/navigation'
import { readPost } from '@/lib/posts'
import EditPostForm from './EditPostForm' // On importe le composant client

interface Props {
  params: {
    slug: string
  }
}

export default function EditPostPage({ params }: Props) {
  const { slug } = params
  const post = readPost(slug)

  if (!post) {
    notFound()
  }

  const { data, content } = post
  const initialTags = Array.isArray(data.tags) ? data.tags.join(', ') : ''

  // On passe les données au composant client
  return (
    <EditPostForm
      slug={slug}
      initialData={{ ...data, description: content, tags: initialTags }}
    />
  )
}
