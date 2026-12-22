// AUTO-GENERATED - do not edit.
/**
 * Hoof Stomp: cast at once, it goes on cooldown and Centaur winds up `windup_time` before the
 * stomp lands. An order given in the windup cuts it short and gives the cooldown back
 * (`IsWindingUp`). The windup is the only sign of the cast, which has no cast point: the stomp
 * lands round Centaur as `modifier_centaur_hoof_stomp_windup` runs out.
 */
declare class centaur_hoof_stomp extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** The stomp lands once the windup is through. */
	public GetBaseActivationDelayForLevel(level: number): number
	public get AppliesUnitState(): bigint
	public get WindupTime(): number
	public get IsWindingUp(): boolean
}
