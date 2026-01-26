import { Feather } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'

const membershipTiers = [
  {
    id: 1,
    name: 'Bronze',
    icon: '🥉',
    color: '#cd7f32',
    pointsNeeded: 0,
    pointsNext: 1000,
    benefits: ['Akses konten dasar', 'Badge Bronze', 'Diskon 5%'],
  },
  {
    id: 2,
    name: 'Silver',
    icon: '🥈',
    color: '#c0c0c0',
    pointsNeeded: 1000,
    pointsNext: 2000,
    benefits: ['Semua benefit Bronze', 'Akses event eksklusif', 'Diskon 10%'],
  },
  {
    id: 3,
    name: 'Gold',
    icon: '🥇',
    color: '#fbbf24',
    pointsNeeded: 2000,
    pointsNext: 5000,
    benefits: ['Semua benefit Silver', 'Priority support', 'Diskon 15%'],
    current: true,
  },
  {
    id: 4,
    name: 'Platinum',
    icon: '💎',
    color: '#e5e7eb',
    pointsNeeded: 5000,
    pointsNext: null,
    benefits: ['Semua benefit Gold', 'VIP access', 'Diskon 25%', 'Exclusive merchandise'],
  },
]

const rewardItems = [
  {
    id: 1,
    title: 'Voucher Diskon 10%',
    points: 500,
    icon: 'tag',
  },
  {
    id: 2,
    title: 'Free Course Premium',
    points: 1000,
    icon: 'book',
  },
  {
    id: 3,
    title: 'Exclusive Merchandise',
    points: 2000,
    icon: 'gift',
  },
  {
    id: 4,
    title: 'Konsultasi 1-on-1',
    points: 1500,
    icon: 'video',
  },
]

const activities = [
  { id: 1, action: 'Menyelesaikan modul', points: '+50', date: '24 Jan 2026' },
  { id: 2, action: 'Mengikuti event', points: '+100', date: '23 Jan 2026' },
  { id: 3, action: 'Referral berhasil', points: '+200', date: '22 Jan 2026' },
  { id: 4, action: 'Tukar reward', points: '-500', date: '21 Jan 2026' },
  { id: 5, action: 'Menyelesaikan quiz', points: '+30', date: '20 Jan 2026' },
]

export default function Membership() {
  const router = useRouter()
  const currentPoints = 3021
  const currentTier = membershipTiers.find(t => t.current)
  const pointsToNext = currentTier?.pointsNext ? currentTier.pointsNext - currentPoints : 0
  const progress = currentTier?.pointsNext 
    ? ((currentPoints - currentTier.pointsNeeded) / (currentTier.pointsNext - currentTier.pointsNeeded)) * 100
    : 100

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()}>
            <Feather name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Membership</Text>
        </View>
        <TouchableOpacity>
          <Feather name="settings" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>Your the best,</Text>
          <Text style={styles.heroSubtitle}>
            Kamu mau membership dan bayar, orang kaya...
          </Text>
        </View>

        {/* Current Membership Card */}
        <View style={styles.currentCard}>
          <View style={styles.currentCardHeader}>
            <View style={styles.tierBadge}>
              <Text style={styles.tierIcon}>{currentTier?.icon}</Text>
            </View>
            <View style={styles.tierInfo}>
              <Text style={styles.tierName}>{currentTier?.name}</Text>
              <Text style={styles.tierDescription}>
                Dapatkan {pointsToNext} points lagi naik ke Platinum
              </Text>
            </View>
            <Text style={styles.currentPoints}>{currentPoints} Points</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
        </View>

        {/* Exchange Points */}
        <View style={styles.sectionContainer}>
          <TouchableOpacity style={styles.exchangeCard}>
            <Feather name="repeat" size={20} color="#64748b" />
            <Text style={styles.exchangeText}>
              Tukarkan points yang kamu dapat menjadi uang
            </Text>
            <Feather name="chevron-right" size={20} color="#64748b" />
          </TouchableOpacity>
        </View>

        {/* All Membership Tiers */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Semua Tingkat Membership</Text>
          {membershipTiers.map((tier) => (
            <View
              key={tier.id}
              style={[
                styles.tierCard,
                tier.current && styles.tierCardActive,
              ]}
            >
              <View style={styles.tierCardHeader}>
                <Text style={styles.tierCardIcon}>{tier.icon}</Text>
                <View style={styles.tierCardInfo}>
                  <Text style={styles.tierCardName}>{tier.name}</Text>
                  <Text style={styles.tierCardPoints}>
                    {tier.pointsNext 
                      ? `${tier.pointsNeeded} - ${tier.pointsNext} points`
                      : `${tier.pointsNeeded}+ points`}
                  </Text>
                </View>
                {tier.current && (
                  <View style={styles.currentBadge}>
                    <Text style={styles.currentBadgeText}>Current</Text>
                  </View>
                )}
              </View>
              <View style={styles.benefitsList}>
                {tier.benefits.map((benefit, index) => (
                  <View key={index} style={styles.benefitItem}>
                    <Feather name="check-circle" size={16} color="#10b981" />
                    <Text style={styles.benefitText}>{benefit}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Rewards */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Tukar Points dengan Reward</Text>
          <View style={styles.rewardsGrid}>
            {rewardItems.map((reward) => (
              <TouchableOpacity key={reward.id} style={styles.rewardCard}>
                <View style={styles.rewardIconContainer}>
                  <Feather name={reward.icon as any} size={24} color="#3b82f6" />
                </View>
                <Text style={styles.rewardTitle} numberOfLines={2}>
                  {reward.title}
                </Text>
                <View style={styles.rewardFooter}>
                  <Text style={styles.rewardPoints}>{reward.points}</Text>
                  <Text style={styles.rewardPointsLabel}>points</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Activity History */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Riwayat Aktivitas Points</Text>
          {activities.map((activity) => (
            <View key={activity.id} style={styles.activityItem}>
              <View style={styles.activityLeft}>
                <View style={styles.activityIcon}>
                  <Feather
                    name={activity.points.startsWith('+') ? 'arrow-up' : 'arrow-down'}
                    size={16}
                    color={activity.points.startsWith('+') ? '#10b981' : '#ef4444'}
                  />
                </View>
                <View>
                  <Text style={styles.activityAction}>{activity.action}</Text>
                  <Text style={styles.activityDate}>{activity.date}</Text>
                </View>
              </View>
              <Text
                style={[
                  styles.activityPoints,
                  activity.points.startsWith('+')
                    ? styles.activityPointsPositive
                    : styles.activityPointsNegative,
                ]}
              >
                {activity.points}
              </Text>
            </View>
          ))}
        </View>

        {/* FAQ Button */}
        <View style={styles.sectionContainer}>
          <TouchableOpacity style={styles.faqButton}>
            <Text style={styles.faqText}>FAQ</Text>
            <Feather name="arrow-right" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#1e293b',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  heroSection: {
    backgroundColor: '#1e293b',
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  heroTitle: {
    fontSize: 16,
    color: '#cbd5e1',
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#94a3b8',
  },
  currentCard: {
    marginHorizontal: 20,
    marginTop: -16,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  currentCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  tierBadge: {
    width: 56,
    height: 56,
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  tierIcon: {
    fontSize: 28,
  },
  tierInfo: {
    flex: 1,
  },
  tierName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginBottom: 2,
  },
  tierDescription: {
    fontSize: 12,
    color: '#64748b',
  },
  currentPoints: {
    fontSize: 16,
    fontWeight: '700',
    color: '#f59e0b',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#fbbf24',
    borderRadius: 4,
  },
  sectionContainer: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  exchangeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 12,
  },
  exchangeText: {
    flex: 1,
    fontSize: 14,
    color: '#64748b',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginBottom: 16,
  },
  tierCard: {
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  tierCardActive: {
    borderColor: '#fbbf24',
    backgroundColor: '#fffbeb',
  },
  tierCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tierCardIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  tierCardInfo: {
    flex: 1,
  },
  tierCardName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
    marginBottom: 2,
  },
  tierCardPoints: {
    fontSize: 12,
    color: '#64748b',
  },
  currentBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: '#fbbf24',
    borderRadius: 12,
  },
  currentBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  benefitsList: {
    gap: 8,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  benefitText: {
    fontSize: 13,
    color: '#475569',
  },
  rewardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  rewardCard: {
    width: '48%',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  rewardIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  rewardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
    minHeight: 40,
  },
  rewardFooter: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  rewardPoints: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3b82f6',
  },
  rewardPointsLabel: {
    fontSize: 12,
    color: '#64748b',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 8,
  },
  activityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  activityIcon: {
    width: 36,
    height: 36,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityAction: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 2,
  },
  activityDate: {
    fontSize: 12,
    color: '#94a3b8',
  },
  activityPoints: {
    fontSize: 16,
    fontWeight: '700',
  },
  activityPointsPositive: {
    color: '#10b981',
  },
  activityPointsNegative: {
    color: '#ef4444',
  },
  faqButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: '#1e293b',
    borderRadius: 12,
  },
  faqText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
});