import { Card } from './Card';
import styles from '../styles/components/StatCard.module.css';

function StatCard({ icon: Icon, label, value, tone = 'default' }) {
  return (
    <Card className={`${styles.card} ${styles[tone]}`}>
      {Icon && (
        <div className={styles.iconWrapper}>
          <Icon size={20} />
        </div>
      )}
      <div className={styles.conteudo}>
        <span className={styles.valor}>{value ?? 0}</span>
        <span className={styles.label}>{label}</span>
      </div>
    </Card>
  );
}

export { StatCard };