// AUTO-GENERATED - do not edit.
declare class modifier_earthshaker_enchant_totem extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * The cleave of the one swing the totem is spent on that catches `victim` within `horizon`
	 * seconds (`Unit.CleaveBlows`): `scepter_cleave_pct` of the attack, with Aghanim's Scepter.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public Remove(): boolean
}
