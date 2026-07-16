'use client'

import Header from './Header'
import BuildingInfo from './BuildingInfo'
import UnitInfo from './UnitInfo'
import UnitList from './UnitList'
import InteriorUI from './InteriorUI'
import PlanView from './PlanView'

export default function ShowroomUI() {
  return (
    <>
      <Header />
      <BuildingInfo />
      <UnitList />
      <UnitInfo />
      <InteriorUI />
      <PlanView />
    </>
  )
}
