// ─── PROYECTO: Configuración de modelos 3D ───
// Soporta: GLB, GLTF, OBJ, FBX
// Los archivos van en /public/models/

export type ModelFormat = 'glb' | 'gltf' | 'obj' | 'fbx'

export interface ModelConfig {
  id: string
  src: string
  format: ModelFormat
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: [number, number, number] | number
}

export interface SceneModel extends ModelConfig {
  category: 'building' | 'amenity' | 'furniture' | 'decoration' | 'landscape'
}
