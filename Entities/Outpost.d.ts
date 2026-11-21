// AUTO-GENERATED - do not edit.
/**
 * An Outpost (`CDOTA_BaseNPC_Watch_Tower`). Sets `IsOutpost` and answers a `RingRadius` of 150;
 * `IsVisibleForEnemies` is always false for it.
 */
declare class Outpost extends Building {
	public readonly Index: number
	/** The name the server gives the Outpost; "" until it sends one. */
	public OutpostName: string
	public get RingRadius(): number
	public IsVisibleForEnemies(_seconds: number): boolean
}
