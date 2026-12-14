// AUTO-GENERATED - do not edit.
/**
 * Juxtapose: a passive whose attacks bring illusions, which Aghanim's Shard makes a cast at
 * nothing as well: Phantom Lancer invisible and `invis_movespeed` faster for `invis_duration`
 * (`modifier_phantom_lancer_juxtapose_invisibility`). The data keeps it a passive with the Shard
 * too; the game takes the cast all the same. Without the Shard it is no cast.
 */
declare class phantom_lancer_juxtapose extends Ability {
	/** As it is cast with the Shard, at nothing with no cast point: the data names the passive alone. */
	public BehaviorOf(_data: AbilityData): DOTA_ABILITY_BEHAVIOR
	/** The cast with the Shard (`BehaviorOf`); the data's passive without it. */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/** Cast with the Shard only; without it, the passive alone. */
	public get CanBeUsable(): boolean
	/** Phantom Lancer is invisible as the cast goes, till he attacks or casts. */
	public get IsInvisibility(): boolean
}
