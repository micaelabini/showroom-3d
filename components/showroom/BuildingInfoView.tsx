'use client'

import { useShowroomData } from '@/lib/showroom-context'

export default function BuildingInfoView() {
  const buildingData = useShowroomData()

  return (
    <div className="fixed inset-0 z-30 overflow-hidden bg-zinc-900">
      <img
        src="/media/home-img.jpg"
        alt={buildingData.name}
        className="h-full w-full object-cover"
        draggable={false}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-8">
        <h1 className="text-3xl font-bold text-white mb-2">{buildingData.name}</h1>
        <p className="text-sm text-zinc-300 max-w-lg">{buildingData.description}</p>
        <p className="text-xs text-zinc-400 mt-2">{buildingData.address}</p>
      </div>
    </div>
  )
}
