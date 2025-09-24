import { NextRequest, NextResponse } from 'next/server'
import { achievementsData } from '@/data/achievements'

// GET /api/achievements - Get achievements
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const unlocked = searchParams.get('unlocked')

    let filteredAchievements = achievementsData

    // Filter by category
    if (category && category !== 'all') {
      filteredAchievements = filteredAchievements.filter(achievement => achievement.category === category)
    }

    // Filter by unlocked status
    if (unlocked !== null) {
      const isUnlocked = unlocked === 'true'
      filteredAchievements = filteredAchievements.filter(achievement =>
        !!achievement.unlockedAt === isUnlocked
      )
    }

    // Sort by unlocked status (unlocked first), then by XP reward
    filteredAchievements.sort((a, b) => {
      const aUnlocked = !!a.unlockedAt
      const bUnlocked = !!b.unlockedAt

      if (aUnlocked !== bUnlocked) {
        return aUnlocked ? -1 : 1
      }

      return b.xpReward - a.xpReward
    })

    return NextResponse.json({
      success: true,
      data: filteredAchievements,
      total: filteredAchievements.length,
      stats: {
        total: achievementsData.length,
        unlocked: achievementsData.filter(a => a.unlockedAt).length,
        locked: achievementsData.filter(a => !a.unlockedAt).length,
        totalXP: achievementsData
          .filter(a => a.unlockedAt)
          .reduce((sum, a) => sum + a.xpReward, 0)
      }
    })
  } catch (error) {
    console.error('Error fetching achievements:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch achievements' },
      { status: 500 }
    )
  }
}

// POST /api/achievements/unlock - Unlock an achievement
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { achievementId } = body

    if (!achievementId) {
      return NextResponse.json(
        { success: false, error: 'Achievement ID is required' },
        { status: 400 }
      )
    }

    const achievement = achievementsData.find(a => a.id === achievementId)

    if (!achievement) {
      return NextResponse.json(
        { success: false, error: 'Achievement not found' },
        { status: 404 }
      )
    }

    if (achievement.unlockedAt) {
      return NextResponse.json(
        { success: false, error: 'Achievement already unlocked' },
        { status: 400 }
      )
    }

    // Unlock the achievement
    achievement.unlockedAt = new Date().toISOString()

    return NextResponse.json({
      success: true,
      data: achievement,
      message: 'Achievement unlocked successfully'
    })
  } catch (error) {
    console.error('Error unlocking achievement:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to unlock achievement' },
      { status: 500 }
    )
  }
}
