const u = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

// Site rule: imagery shows only men or empty gyms/equipment — no photos of women.
export const IMAGES = {
  hero: u("1581009146145-b5ef050c2e1e", 1600), // man, curls
  auth: u("1532029837206-abbe2b7620e3", 1200), // man, barbell squat
  about: u("1583454110551-21f2fa2afe61", 1400), // hand on dumbbell rack
  about2: u("1571902943202-507ec2618e8f", 1400), // empty gym, b/w
  cta: u("1605296867304-46d5465a13f1", 1800), // man, deadlift
  programs: [
    u("1517836357463-d25dfeac3438", 800), // strength — barbell
    u("1594737625785-a6cbdabd333c", 800), // hiit — man, push-ups
    u("1571902943202-507ec2618e8f", 800), // cardio — treadmills
    u("1526506118085-60ce8714f8c5", 800), // calisthenics — man, pull-up
    u("1549060279-7e168fcee0c2", 800), // functional — grip on barbell
    u("1584735935682-2f2b69dff9d2", 800), // nutrition — equipment flat lay
  ],
  gyms: {
    dark: u("1593079831268-3381b0db4a77"),
    bright: u("1540497077202-7c8a3999166f"),
    industrial: u("1623874514711-0f321325f318"),
    studio: u("1576678927484-cc907957088c"),
    machines: u("1570829460005-c840387bb1ca"),
    mono: u("1571902943202-507ec2618e8f"),
  },
};
