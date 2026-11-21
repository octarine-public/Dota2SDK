// AUTO-GENERATED - do not edit.
 
/**
 * The fields of the game's `entity_killed` event: what `GameEvent` hands over as `obj` when
 * `eventName` is `"entity_killed"`. On it the SDK sets the entity's `LifeState` to
 * `LIFE_DEAD`, unless it already was, and fires `LifeStateChanged`.
 */
declare interface IEntityKilled {
	/** Index of the entity killed. */
	entindex_killed: number
	/** Index of the entity the game names as the killer. */
	entindex_attacker: number
	/** Index of the ability or item the game names as dealing the kill. */
	entindex_inflictor: number
	/** The killing damage's flags as the game sends them. */
	damagebits: number
	/** The server tick the game sends with the kill. */
	server_tick: number
}
