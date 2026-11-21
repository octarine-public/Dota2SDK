// AUTO-GENERATED - do not edit.
/**
 * Line of sight over the map grid as the game draws its fog of war. A viewer sees a cell when its
 * centre is within vision range of the viewer's cell centre and the line between them crosses no
 * tree, no fog blocker of the map (`ent_fow_blocker_node`) and no cell a terrain level
 * (`LevelHeight`) above the viewer's; a line through a corner crosses neither cell beside it. The
 * cell seen may itself block. Flying vision ignores all three. Every tree blocks here, though the
 * game sees past some trees of the bases and the river.
 * @example
 * const seen = VisionSDK.Terrain.Sees(ward.Position, hero.Position, ward.VisionRange, false)
 */
interface TerrainSight {
	/** Lets go of the map's levels and blockers; they are read again from the next map. */
	Clear(): void
	/**
	 * Whether a viewer standing at `from` with vision `range` sees `to`; with `flying` vision
	 * nothing but the range limits it. False off the map grid.
	 */
	Sees(from: Vector2 | Vector3, to: Vector2 | Vector3, range: number, flying: boolean): boolean
}
