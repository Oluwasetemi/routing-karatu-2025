import { useHead } from '@unhead/react'
import useSWR from 'swr'
import axios from 'axios'
import { Link } from 'react-router'

const fetcher = (url) => axios.get(url).then(res => res.data)

function Posts() {
  const { data, isLoading, error } = useSWR('https://api.oluwasetemi.dev/posts', fetcher);

  useHead({
    title: 'Karatu - Posts',
    meta: [
      { name: 'description', content: 'Posts page' },
    ],
  })

  return (
    <div>
      {isLoading && <div>Loading...</div>}
      {error && <div>Error</div>}
      {data && <ul>
        {data.data.map(post => <li key={post.id}>
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </li>)}
      </ul>}
    </div>
  )
}

export default Posts
