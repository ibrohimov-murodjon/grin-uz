'use client';

import styles from '../../styles/account.module.css';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../context/auth-context';
import { getMyBalance, getMyTransactions } from '../api/account';

/* ===== HELPERS ===== */

function getTransactionTitle(tx) {
  if (tx.type === 'course_purchase') {
    return `Kurs xaridi: ${tx.course?.title}`;
  }
  return tx.description || 'Tranzaksiya';
}

function isExpense(tx) {
  return tx.type === 'course_purchase';
}

export default function AccountPage() {
  const { user } = useAuth();
  const { t } = useTranslation();

  // BALANCE (O'ZGARMADI)
  const { data: balanceData, isLoading: balanceLoading } = useQuery({
    queryKey: ['myBalance'],
    queryFn: getMyBalance,
    enabled: !!user,
    staleTime: 60 * 1000,
  });

  // TRANSACTIONS
  const { data: transactionsData, isLoading: txLoading } = useQuery({
    queryKey: ['myTransactions'],
    queryFn: getMyTransactions,
    enabled: !!user,
    staleTime: 30 * 1000,
  });

  const balance = balanceData?.data?.amount || 0;
  const transactions = transactionsData?.data || [];

  return (
    <div className={styles.account}>
      <div className={styles.container}>
        <h1>{t('account.title', 'Hisobim')}</h1>

        {/* BALANCE */}
        <div className={styles.balanceCard}>
          <p className={styles.label}>{t('account.balance', 'Balans')}</p>
          <h2>
            {balanceLoading
              ? '...'
              : `${Number(balance).toLocaleString()} so‘m`}
          </h2>
        </div>

        {/* TRANSACTIONS */}
        <div className={styles.transactions}>
          <h3>{t('account.transactions', 'So‘nggi tranzaksiyalar')}</h3>

          {txLoading && <p>Yuklanmoqda...</p>}
          {!txLoading && transactions.length === 0 && <p>Tranzaksiya yo‘q</p>}

          {transactions.map((tx) => {
            const expense = isExpense(tx);

            return (
              <div key={tx.id} className={styles.transactionItem}>
                {/* LEFT */}
                <div>
                  <p className={styles.txTitle}>{getTransactionTitle(tx)}</p>

                  <p className={styles.txMeta}>Admin: {tx.admin?.fullname}</p>

                  <span className={styles.txDate}>
                    {new Date(tx.created_at).toLocaleString()}
                  </span>
                </div>

                {/* RIGHT */}
                <div style={{ textAlign: 'right' }}>
                  <p className={expense ? styles.expense : styles.income}>
                    {expense ? '-' : '+'}
                    {Number(tx.amount).toLocaleString()} so‘m
                  </p>

                  <span className={styles.txBalance}>
                    {Number(tx.balance_before).toLocaleString()} →
                    {Number(tx.balance_after).toLocaleString()}
                  </span>
                </div>
              </div>
            );
          })}

          <button className={styles.viewAll}>
            {t('account.viewAll', 'Barchasini ko‘rish')}
          </button>
        </div>
      </div>
    </div>
  );
}
