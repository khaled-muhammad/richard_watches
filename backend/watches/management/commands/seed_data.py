"""
Management command to seed the database with initial watch data.
"""
from django.core.management.base import BaseCommand
from watches.models import Collection, Watch, WatchSpec


class Command(BaseCommand):
    help = 'Seeds the database with initial watch data'

    def handle(self, *args, **options):
        self.stdout.write('Seeding database...')
        
        # Create Space Timer collection
        space_timer, created = Collection.objects.get_or_create(
            slug='space-timer',
            defaults={
                'name': 'Space Timer',
                'description': 'A masterpiece of celestial engineering, the Space Timer collection captures the infinite depth of the cosmos.',
                'is_featured': True
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'Created collection: {space_timer.name}'))
        
        # Create Opus collection
        opus, created = Collection.objects.get_or_create(
            slug='opus',
            defaults={
                'name': 'Opus',
                'description': 'The Opus collection represents the pinnacle of Swiss watchmaking tradition.',
                'is_featured': True
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'Created collection: {opus.name}'))
        
        # Create Regulator collection
        regulator, created = Collection.objects.get_or_create(
            slug='flying-regulator',
            defaults={
                'name': 'Flying Regulator',
                'description': 'Innovation meets tradition in the Flying Regulator collection.',
                'is_featured': True
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'Created collection: {regulator.name}'))
        
        # Watch data from frontend with filter fields
        watches_data = [
            {
                'slug': 'space-timer-black-hole',
                'name': 'Space Timer Black Hole',
                'model_number': 'CH-9345M.2-GRBK',
                'description': 'A masterpiece of celestial engineering, featuring a hand-guilloché dial and a moon phase complication that captures the infinite depth of a black hole.',
                'price': 14900,
                'limited_to': 50,
                'base_color': '#101015',
                'image': 'https://maddalonijewelers.com/cdn/shop/files/Chronoswiss_Space-Timer-Black-Hole_CH-9345M_2-BKGR_front_tw_left.webp?v=1716888943',
                'collection': space_timer,
                'material_type': 'stainless-steel',
                'case_size': 44,
                'functions_count': 3,
                'specs': {
                    'case_material': 'Stainless steel, DLC-coated',
                    'diameter': '44 mm',
                    'movement': 'Automatic, Caliber C.304',
                    'power_reserve': '42 hours',
                    'water_resistance': '10 bar'
                }
            },
            {
                'slug': 'space-timer-jupiter-gold',
                'name': 'Space Timer Jupiter Gold',
                'model_number': 'CH-9341.2-CUBK',
                'description': 'Inspired by the gas giant, this timepiece features warm gold tones and celestial complications.',
                'price': 16500,
                'limited_to': 50,
                'base_color': '#b28974',
                'image': 'https://chronoswiss.com/cdn-cgi/image/format=webp,quality=100,slow-connection-quality=50,fit=scale-down,width=640/storage/2230-2708b2412956154055212bc02d041e43/Chronoswiss_Space-Timer-Jupiter-Gold_CH-9341_2-CUBK_front_tw_left.png',
                'collection': space_timer,
                'material_type': 'red-gold',
                'case_size': 40,
                'functions_count': 3,
                'specs': {
                    'case_material': '18K Red Gold',
                    'diameter': '40 mm',
                    'movement': 'Automatic, Caliber C.304',
                    'power_reserve': '42 hours',
                    'water_resistance': '10 bar'
                }
            },
            {
                'slug': 'space-timer-celestial-blue',
                'name': 'Space Timer Celestial Blue',
                'model_number': 'CH-9346B-AZUL',
                'description': 'A cosmic journey on your wrist, featuring a deep blue dial reminiscent of the night sky.',
                'price': 15800,
                'limited_to': 30,
                'base_color': '#2f4fa2',
                'image': 'https://www.watchpro.com/cloud/2024/09/19/jk8hZ6wz-Chronoswiss_Spacetimer_1_front_tw_left-1200x900.png',
                'collection': space_timer,
                'material_type': 'titanium',
                'case_size': 38,
                'functions_count': 2,
                'specs': {
                    'case_material': 'Titanium',
                    'diameter': '38 mm',
                    'movement': 'Automatic, Caliber C.304',
                    'power_reserve': '42 hours',
                    'water_resistance': '10 bar'
                }
            },
            {
                'slug': 'space-timer-supernova',
                'name': 'Space Timer Supernova',
                'model_number': 'CH-9343M.2-SIBK',
                'description': 'Capturing the explosive energy of dying stars, this timepiece features bold red accents.',
                'price': 14900,
                'limited_to': 40,
                'base_color': '#ac2c30',
                'image': 'https://chronoswiss.com/cdn-cgi/image/format=webp,quality=100,slow-connection-quality=50,fit=scale-down,width=640/storage/1743-d72280b6ef9b24d13ef9dcff39b41a26/Chronoswiss_Delphis-Firestarter_CH-1429-BKRE_front_tw_left.png',
                'collection': space_timer,
                'material_type': 'carbon',
                'case_size': 44,
                'functions_count': 2,
                'specs': {
                    'case_material': 'Carbon fiber composite',
                    'diameter': '44 mm',
                    'movement': 'Automatic, Caliber C.304',
                    'power_reserve': '42 hours',
                    'water_resistance': '10 bar'
                }
            },
            {
                'slug': 'opus-chronograph',
                'name': 'Opus Chronograph',
                'model_number': 'CH-7543.1-SI',
                'description': 'A masterfully crafted chronograph showcasing the art of Swiss watchmaking.',
                'price': 18500,
                'limited_to': 100,
                'base_color': '#c0c0c0',
                'image': 'https://chronoswiss.com/cdn-cgi/image/format=webp,quality=100,slow-connection-quality=50,fit=scale-down,width=640/storage/1648-963d8d69f067634f59e951474a001a3c/Chronoswiss_Opus-Chronograph_CH-7543_1-SI_front_tw_left.png',
                'collection': opus,
                'material_type': 'platinum',
                'case_size': 41,
                'functions_count': 3,
                'specs': {
                    'case_material': 'Platinum 950',
                    'diameter': '41 mm',
                    'movement': 'Automatic Chronograph, Caliber C.753',
                    'power_reserve': '48 hours',
                    'water_resistance': '5 bar'
                }
            },
            {
                'slug': 'flying-regulator-night-and-day',
                'name': 'Flying Regulator Night-and-Day',
                'model_number': 'CH-1243.3-BK',
                'description': 'An iconic regulator dial with a day/night indicator, showcasing precision and elegance.',
                'price': 11200,
                'limited_to': 50,
                'base_color': '#222222',
                'image': 'https://chronoswiss.com/cdn-cgi/image/format=webp,quality=100,slow-connection-quality=50,fit=scale-down,width=640/storage/1703-a18c645e7f6774a3f5f3e795f9c4c1e4/Chronoswiss_Flying-Regulator-Night-and-Day_CH-1243_3-BK_front_tw_left.png',
                'collection': regulator,
                'material_type': 'ceramic',
                'case_size': 41,
                'functions_count': 1,
                'specs': {
                    'case_material': 'Black Ceramic',
                    'diameter': '41 mm',
                    'movement': 'Automatic, Caliber C.122',
                    'power_reserve': '46 hours',
                    'water_resistance': '3 bar'
                }
            },
        ]
        
        for watch_data in watches_data:
            specs_data = watch_data.pop('specs')
            collection = watch_data.pop('collection')
            
            watch, created = Watch.objects.update_or_create(
                slug=watch_data['slug'],
                defaults={**watch_data, 'collection': collection}
            )
            
            if created:
                self.stdout.write(self.style.SUCCESS(f'Created watch: {watch.name}'))
            else:
                self.stdout.write(f'Updated watch: {watch.name}')
            
            # Create or update specs
            WatchSpec.objects.update_or_create(
                watch=watch,
                defaults=specs_data
            )
            self.stdout.write(f'  Updated specs for {watch.name}')
        
        self.stdout.write(self.style.SUCCESS('Database seeding complete!'))
