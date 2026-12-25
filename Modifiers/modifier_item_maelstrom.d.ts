// AUTO-GENERATED - do not edit.
/**
 * Maelstrom's passive: its bonus damage and attack speed, and Chain Lightning on a chance of each
 * attack (`chain_chance`), which hits the unit attacked first.
 */
declare class modifier_item_maelstrom extends Modifier {
	/**
	 * Chain Lightning's `chain_damage` on its chance, at the attack's Item Potency
	 * (`Unit.AttackPotencyOn`); none from an illusion or at a building.
	 */
	public SwingProc(target: Unit, _started: boolean, out: ISwingProc): boolean
	/**
	 * Chain Lightning hopping from the unit its bearer attacks to `victim` within `chain_radius` of
	 * it, `chain_delay` after the attack lands: on its chance, so at the highest roll alone.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
