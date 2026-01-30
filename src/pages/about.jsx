import { useHead } from '@unhead/react'

function About({ name }) {
  useHead({
    title: 'About',
    meta: [
      { name: 'description', content: 'About page' },
    ],
  })
  return (
    <div>About {name.toUpperCase()}</div>
  )
}

export default About
