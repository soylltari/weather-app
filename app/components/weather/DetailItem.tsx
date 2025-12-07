import Image from "next/image";
import styles from "@/app/components/ui/DetailItem.module.scss";

interface DetailItemProps {
  icon: string;
  label: string;
  value: string;
}

export default function DetailItem({ icon, label, value }: DetailItemProps) {
  return (
    <div className={styles.item}>
      <div>
        <Image src={icon} alt={label} width={40} height={40} />
      </div>
      <div className={styles.info}>
        <h3 className={styles.label}>{label}</h3>
        <p className={styles.value}>{value}</p>
      </div>
    </div>
  );
}
