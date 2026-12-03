// AUTO-GENERATED - do not edit.
/**
 * Counterspell: a shell round Anti-Mage for `MaxDuration` that sends back every targeted spell
 * landing on him meanwhile, as a Lotus Orb does (`Unit.ReflectsAt`), and takes it, as a Lotus Orb
 * does not (`BlocksTargetedSpells`, `Unit.AbsorbsAt`); with the Shard each one sent back brings an
 * illusion of his by its caster.
 */
declare class antimage_counterspell extends Ability {
	public get BlocksTargetedSpells(): boolean
	public get ReflectsTargetedSpells(): boolean
	/**
	 * Whether its shell, standing as `threat` lands, sends it back: an enemy's spell bound to its
	 * owner (`Threat.BoundTo`) that a Lotus Orb sends back too (`Threat.TriggersSpellBlock`), homing
	 * on him or still in its cast point at him - not Hairball's goo, nor one bound to another unit.
	 * @example
	 * const back = antimage.Threats.some(threat => counterspell.SendsBack(threat))
	 */
	public SendsBack(threat: Threat): boolean
}
