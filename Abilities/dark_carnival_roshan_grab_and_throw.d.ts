// AUTO-GENERATED - do not edit.
/**
 * Cosmic Roshan's Grab and Throw: cast at a hero within its cast range, it takes hold of the hero
 * as the cast point ends, then throws it out of the room as the channel ends, and the throw deals
 * `damage`. It reaches `PredictionSDK.Threats` as the cast at the hero Roshan faces, landing as
 * the cast point ends, when it takes hold.
 */
declare class dark_carnival_roshan_grab_and_throw extends Ability {
	/** The grab lands as the cast point ends; the channel only holds the hero it took. */
	public get ChannelLands(): boolean
	public GetBaseDamageForLevel(level: number): number
}
