// AUTO-GENERATED - do not edit.
/**
 * An arrow the game shows the local player of a Dark Carnival match to say where to go next
 * (`DarkCarnivalSDK.DirectionHints`): at a spot, or at a unit when it names one.
 * @example
 * const hint = DarkCarnivalSDK.DirectionHints[0]
 * if (hint !== undefined && hero.Distance2D(hint.Position) > 300) {
 * 	hero.MoveTo(hint.Position)
 * }
 */
interface DarkCarnivalDirectionHint {
	/** The ID the game shows and hides it by. */
	readonly ID: number
	/** The index of the unit it points at; -1 when it points at a spot. */
	readonly EntityIndex: number
	/** The unit it points at while the client has it. */
	get Entity(): Nullable<Entity>
	/** Where it points: its unit while the client has it, its spot otherwise. */
	get Position(): Vector3
}
