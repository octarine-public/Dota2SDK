// AUTO-GENERATED - do not edit.
/**
 * Snakekiss as the Dark Carnival plays it: the allied unit it is cast on gets `base_heal` at once
 * and `tick_heal` a second for `duration` under `modifier_venomancer_snakekiss`, and `base_heal`
 * again each time it or a unit it controls attacks while that lasts.
 */
declare class venomancer_snakekiss extends Ability implements IHealthRestore<Unit> {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public readonly HealthRestoreModifierName = "modifier_venomancer_snakekiss"
	/** It quickens its bearer's attacks, each of them healing him: cast as the fight begins too. */
	public get IsCombatBuff(): boolean
	/** What it gives for sure: `base_heal` and `tick_heal` for each second of `duration`. */
	public GetHealthRestore(_target: Unit): number
	public IsHealthRestore(): this is IHealthRestore<Unit>
}
