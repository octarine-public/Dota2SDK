// AUTO-GENERATED - do not edit.
/**
 * Illuminate: a channel of up to `max_channel_time` gathering a wave that leaves the channeller
 * as it ends, or as `keeper_of_the_light_illuminate_end` releases it, and runs `range` down a
 * line `radius` wide at `speed`, dealing up to `total_damage` for a whole channel. In Spirit Form
 * a spirit left where Keeper of the Light stood channels it: he walks, attacks and casts meanwhile.
 * The wave is no projectile the client hears of: only its particle, shown as it leaves, tells it -
 * the channel's end takes the cast's threat away, and in Spirit Form there is no channel at all.
 */
declare class keeper_of_the_light_illuminate extends Ability implements INuke {
	/** Share of a whole channel, from 0 to 1, the wave thrown last gathered; 1 before any. */
	public WavePower: number
	public IsNuke(): this is INuke
	/**
	 * Without the channelled flag in Spirit Form, though the data keeps it: the channel is then
	 * the spirit's, a thinker with `modifier_keeper_of_the_light_illuminate` where he stood.
	 * Neither the hero nor the ability channels, and the cooldown runs from the cast.
	 */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** The damage of a whole channel; a wave released sooner deals its share. */
	public GetBaseDamageForLevel(level: number): number
	/** The wave leaves when the channel ends; a whole channel by default. */
	public GetBaseActivationDelayForLevel(level: number): number
	/** He may release the wave at any moment of the channel. */
	public get LetGoSooner(): number
	public get Range(): number
}
