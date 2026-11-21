// AUTO-GENERATED - do not edit.
/**
 * Where the map's currents that speed a walker going their way (`modifier_path_movespeed`) lie
 * and which way they run, learnt from units walking: the game sends each unit's bonus, not the
 * currents. A cell a unit walks through with its bonus rising or at the most seen is voted a
 * current's, running the unit's way; with the bonus fading or 0 it is voted not one, unless the
 * unit walks against the current. The majority decides. Forgotten when the game ends.
 * @example
 * const path = hero.FindPath(target.Position)
 * const time = path === undefined ? Infinity : PathfinderSDK.PathSpeed.WalkTime(path, 300, 450)
 */
interface PathSpeedMap {
	/** The bonus a current gives at its most, as the game showed it; 0 before any. */
	get FullBonus(): number
	/**
	 * Whether a walk through the cell at `position` the way of `x`, `y` goes with a current seen
	 * there.
	 */
	WithCurrent(position: Vector3, x: number, y: number): boolean
	/**
	 * Seconds a walk along `path` takes: at `on` while it goes with a current seen from its start,
	 * at `off` from the first stretch that does not - a current's bonus is the walker's own, kept
	 * while it walks the current's way and lost once it turns against or off it; a walk meeting
	 * another current later gains little before it leaves that one too.
	 */
	WalkTime(path: Path, off: number, on: number): number
	/** Forgets what was learnt and lets go of the cells; they are sized again to the next map grid. */
	Clear(): void
}
