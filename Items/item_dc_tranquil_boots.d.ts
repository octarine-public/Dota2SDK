// AUTO-GENERATED - do not edit.
/**
 * The event's Tranquil Boots: cast on their holder or an allied hero, they heal `heal_amount` over
 * `heal_duration` seconds through `modifier_item_dc_tranquil_boots_heal`.
 */
declare class item_dc_tranquil_boots extends Item implements IHealthRestore<Unit> {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public readonly HealthRestoreModifierName = "modifier_item_dc_tranquil_boots_heal"
	public GetHealthRestore(_target: Unit): number
	public IsHealthRestore(): this is IHealthRestore<Unit>
}
