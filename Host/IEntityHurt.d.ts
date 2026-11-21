// AUTO-GENERATED - do not edit.
 
/**
 * The fields of the game's `entity_hurt` event: what `GameEvent` hands over as `obj` when
 * `eventName` is `"entity_hurt"`.
 */
declare interface IEntityHurt {
	/** Index of the entity that took the damage, whether or not it died. */
	entindex_killed: number
	/** Index of the entity that dealt it. */
	entindex_attacker: number
	/**
	 * Index of the ability or item that dealt it; the SDK takes a hurt with no ability here for
	 * an attack's.
	 */
	entindex_inflictor: number
	/** The damage's flags as the game sends them. */
	damagebits: number
	/** Health the hit took. */
	damage: number
}
