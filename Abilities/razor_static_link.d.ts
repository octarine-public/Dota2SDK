// AUTO-GENERATED - do not edit.
declare class razor_static_link extends Ability implements IDebuff {
	public readonly DebuffModifierName = "modifier_razor_static_link_debuff"
	/** The link is no projectile a dodge takes. */
	public get Disjointable(): boolean
	public IsDebuff(): this is IDebuff
	public GetBaseAOERadiusForLevel(level: number): number
	/** The link is on its target as the cast goes off: nothing flies, whatever the data's `speed`. */
	public GetBaseSpeedForLevel(_level: number): number
}
