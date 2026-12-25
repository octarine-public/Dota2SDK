// AUTO-GENERATED - do not edit.
/**
 * Trample on Primal Beast: looked at every 0.1 s, he stomps the enemies within `effect_radius` at
 * the first look, then once he has covered `step_distance`, however he is moved. The count of his
 * way starts anew at every stomp.
 */
declare class modifier_primal_beast_trample extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	public PostDataUpdate(): void
	/**
	 * The stomps to come at a unit he walks by: the first look's, then one at the look he has
	 * covered `step_distance` by, while the two are within `effect_radius` of each other the way
	 * they go now.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
