// AUTO-GENERATED - do not edit.
/**
 * The bubble frog's Bubble Cannon: from the start of its channel to its end, bubbles `radius` wide
 * fly at `speed` from it as far as its cast range, one way after another within `rotation_angle`
 * about the way it faces, each dealing `attack_damage_pct` percent of its attack. It reaches
 * `PredictionSDK.Threats` as that fan while it casts and channels (`ChannelStreams`), and each
 * bubble as its own line once it flies.
 */
declare class dark_carnival_bubble_cannon extends Ability {
	/** Its bubbles fly all through its channel, from its start. */
	public get ChannelStreams(): boolean
	/** The fan the bubbles fly in: `rotation_angle` wide about the way the frog faces, out to its reach. */
	public get EndRadius(): number
	/** Each bubble flies its own line `radius` wide: the fan is the spread of the bubbles. */
	public get ProjectileEndRadius(): number
	/** A bubble hits where it flies, not a fan's width ahead of it. */
	public get FrontLead(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetRawDamage(): number
}
