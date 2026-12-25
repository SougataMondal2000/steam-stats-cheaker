import Header from '@/components/Header'
import Explorer from '@/components/Explorer'
import styles from './page.module.css'

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />
      <Explorer />
    </div>
  )
}
