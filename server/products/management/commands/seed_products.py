
from django.core.management.base import BaseCommand
from products.models import Product


class Command(BaseCommand):
    help = "Add 50 sample fashion products"

    def handle(self, *args, **kwargs):
        products = [
            # T-Shirts (1–5)
            ("Oversized Black T-Shirt", 
             "Zara",
               "T-Shirts",
                 799,
                   20,
                  "https://assets.ajio.com/medias/sys_master/root/20240422/Vd0E/662610c116fd2c6e6ac47a94/-473Wx593H-467267590-black-MODEL.jpg"
            ),
            ("Classic White T-Shirt", 
             "H&M", 
             "T-Shirts",
               599,
                25,
                "https://p3india.com/cdn/shop/files/2253_Model_3.jpg?v=1768894359&width=1445" 
            ),
            ("Graphic Print T-Shirt", 
             "Nike",
               "T-Shirts", 
               999,
                15,
                "https://img.tatacliq.com/images/i19//437Wx649H/MP000000023385886_437Wx649H_202408212350381.jpeg"
                 
            ),
            ("Cotton Polo T-Shirt", 
             "Puma", 
             "T-Shirts",
               899, 
               18,
               "https://assets.ajio.com/medias/sys_master/root/20241018/Mtzn/6712123b260f9c41e883dd46/-473Wx593H-469705034-black-MODEL.jpg"
               ),
            ("Striped T-Shirt",
              "Tommy Hilfiger",
                "T-Shirts",
                  1199,
                    12,
                    "https://assets.ajio.com/medias/sys_master/root/20240210/MHf3/65c6d4c216fd2c6e6aee32e0/-473Wx593H-466998541-blue-MODEL.jpg"
                    ),

            # Shirts (6–10)
            ("Blue Casual Shirt",
              "H&M", 
              "Shirts",
                999,
                  15,
                  "https://www.urbanofashion.com/cdn/shop/files/shirtsolreg-01-navy_1.jpg?v=1757902898"
                  
                  ),
            ("Checked Flannel Shirt", 
             "Levi's", 
             "Shirts",
               1299,
                 12,
                 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoimo2glEY3Kl24O5Zi6E5D5ltqRqq4Xi_UjP0OgCYF3oyBtkN0aVyerfC&s=10"),
            ("White Formal Shirt", "Calvin Klein", "Shirts", 1599, 10,"https://filohevis.com/cdn/shop/files/IMG_7422.jpg?v=1719227824&width=1600"),
            ("Linen Summer Shirt", "Zara", "Shirts", 1199, 16,"https://urturms.com/cdn/shop/files/turms-intelligent-linen-luxe-shirt-peach-fuzz-sustainable-summer-wear-linen-shirts.jpg?v=1776752602"),
            ("Denim Shirt", "Levi's", "Shirts", 1499, 9,"https://www.powerlook.in/cdn/shop/files/2_8673a96b-b3c3-44dc-afbd-860512b42c3c.jpg?v=1769514254"),

            # Jeans (11–15)
            ("Slim Fit Blue Jeans", "Levi's", "Jeans", 1799, 15,"https://www.only.in/cdn/shop/files/900742401_g0.jpg?v=1745910181&width=2048"),
            ("Black Straight Jeans", "Zara", "Jeans", 1499, 12,"https://assets.ajio.com/medias/sys_master/root/20241025/Daj0/671b7d09f9b8ef490be0ed6b/-473Wx593H-700311761-black-MODEL.jpg"),
            ("Classic Denim Jeans", "H&M", "Jeans", 1299, 20,"https://assets.myntassets.com/w_412,q_50,,dpr_3,fl_progressive,f_webp/assets/images/2026/JULY/24/mg5Eu3M2_38e78913a111405c999390231e0e460d.jpg"),
            ("Relaxed Fit Jeans", "Tommy Hilfiger", "Jeans", 2199, 8,"https://www.urbanofashion.com/cdn/shop/files/jeanlstowl-mblue-1_6cfcdfec-25fa-4d05-a833-cb48b3a387ce.jpg?v=1776428487"),
            ("Dark Blue Skinny Jeans", "Calvin Klein", "Jeans", 1999, 10,"https://levi.in/cdn/shop/files/244750266_01_Styleshot.jpg?v=1774266780"),

            # Dresses (16–20)
            ("Floral Summer Dress", "Zara", "Dresses", 1499, 12,"https://www.missmosa.in/cdn/shop/files/Darcy_Floral_Summer_Dress_1.jpg?v=1782747323"),
            ("Black Party Dress", "Gucci", "Dresses", 3999, 5,"https://www.shopsera.com/cdn/shop/files/LA4643-BlackVL1.jpg?v=1763023516"),
            ("Casual Midi Dress", "H&M", "Dresses", 1199, 15,"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSObAXmFONWlzIWnNRr7_ixodAGUKx14WSP6xHZF53DqGscEl_hdu-qHok&s=10"),
            ("Elegant Evening Dress", "Prada", "Dresses", 4999, 4,"https://cdn-1.azazie.com/upimg/s360/cc/6f/46fbfa609f0d9a66b23f59ee89d8cc6f.jpg"),
            ("Printed Maxi Dress", "Zara", "Dresses", 1799, 9,"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyE4SbFxvZC706ZEgmjsuYcxK3XNNxYjaU2hxb4g-GW80wl1jDRxhzdPY&s=10"),

            # Jackets (21–25)
            ("Olive Green Jacket", "Zara", "Jackets", 1999, 10,"https://assets.ajio.com/medias/sys_master/root/20240514/ASrP/6643400d05ac7d77bb5923f8/-473Wx593H-466724757-olive-MODEL.jpg"),
            ("Denim Jacket", "Levi's", "Jackets", 2499, 8,"https://www.urbanofashion.com/cdn/shop/files/jakt-denimball-lblue_46136317-13f5-4a48-b128-4893e6bc9b90.jpg?v=1758334769"),
            ("Black Bomber Jacket", "Nike", "Jackets", 2299, 9,"https://image.hm.com/assets/hm/58/5e/585ee01b7fcb686d00a974ac297fffe79f9212b6.jpg?imwidth=768"),
            ("Hooded Sports Jacket", "Adidas", "Jackets", 1899, 14,"https://chkokko.com/cdn/shop/files/1_cabec0d5-f040-4bc4-9fd7-5e5fe76ce513.jpg?v=1733395396"),
            ("Classic Winter Jacket", "Puma", "Jackets", 2799, 7,"https://wildcraft.com/media/catalog/product/j/c/jckh3ypvmzd5vqvj_2.jpg?width=960"),

            # Shoes (26–30)
            ("Red Running Shoes", "Nike", "Shoes", 2499, 12,"https://5.imimg.com/data5/SELLER/Default/2023/1/KW/JL/RX/42609945/sports-shoes.jpg"),
            ("White Casual Sneakers", "Adidas", "Shoes", 2199, 15,"https://img.tatacliq.com/images/i29/1348Wx2000H/MP000000029671510_1348Wx2000H_202601040140422.jpeg"),
            ("Black Sports Shoes", "Puma", "Shoes", 1999, 10,"https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/312492/03/sv01/fnd/IND/fmt/png/PUMA-QuickBlaze-Men's-Everyday-Running-Shoes"),
            ("Classic Leather Sneakers", "Gucci", "Shoes", 5999, 4,"https://i.ebayimg.com/images/g/bzQAAeSwuRxqSvg1/s-l1200.webp"),
            ("Everyday Walking Shoes", "H&M", "Shoes", 1499, 18,"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQMP9iB59kk31EyQYlIrEX-qjNGi_grdecjmiGR3dqwWYVESkehRNWK6k&s=10"),

            # Casual (31–35)
            ("Casual Cotton Hoodie", "Adidas", "Casual", 1499, 15,"https://img.tatacliq.com/images/i28/437Wx649H/MP000000029101907_437Wx649H_202511081520071.jpeg"),
            ("Beige Chino Trousers", "Zara", "Casual", 1399, 10,"https://static.zara.net/assets/public/d041/85fc/e3fa40d18808/a0d767a1a2a0/04015640721-e1/04015640721-e1.jpg?ts=1785833140921"),
            ("Everyday Joggers", "Puma", "Casual", 999, 20,"https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/695464/05/mod02/fnd/IND/fmt/png/Men's-Everyday-Comfort-Woven-Lounge-Pants"),
            ("Casual Denim Shorts", "Levi's", "Casual", 899, 14,"https://assets.myntassets.com/assets/images/2025/APRIL/7/VpjbzDQ8_fcd2302c3afc4da59d73c91a72db22ea.jpg"),
            ("Printed Summer Top", "H&M", "Casual", 799, 18,"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8hVIh6191QIoHz9ZEiD08vD3ezni3R3AhtnzcaXnzB72enhji7tPYYmeI&s=10"),

            # Formal (36–40)
            ("Classic Black Blazer", "Calvin Klein", "Formal", 3499, 6,"https://imagescdn.peterengland.com/img/app/product/6/662943-21259034.jpg?auto=format&w=487"),
            ("Formal Grey Trousers", "Zara", "Formal", 1799, 9,"https://themanatomy.com/cdn/shop/files/Wine_Shirt_Light_Grey_pant.png?v=1774618750&width=2048"),
            ("Slim Fit Formal Suit", "Tommy Hilfiger", "Formal", 5999, 4,"https://i.etsystatic.com/30129981/r/il/dc91a5/7582985751/il_570xN.7582985751_axfv.jpg"),
            ("Formal White Blouse", "Prada", "Formal", 2499, 7,"https://m.media-amazon.com/images/I/81-s1xzV2RL._AC_UY1100_.jpg"),
            ("Navy Blue Waistcoat", "Gucci", "Formal", 3999, 3,"https://assets.myntassets.com/w_412,q_50,,dpr_3,fl_progressive,f_webp/assets/images/2026/JUNE/3/AN2KE6QX_8ce6e96b93df417084b8247f2e24adde.jpg"),

            # Party (41–45)
            ("Sequin Party Top", "Zara", "Party", 1599, 8,"https://lazostore.in/cdn/shop/files/1B7F93F5-8337-4D6A-8E54-5F73073E5681.jpg?v=1752749877"),
            ("Elegant Black Gown", "Prada", "Party", 4999, 3,"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXldUlr7B5-XdhpU4sm64TBdYphsmvXxqui5p-LMTcS1Ew0xtC3cKZPb4&s=10"),
            ("Party Wear Shirt", "Gucci", "Party", 4499, 4,"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDOlHUDko-DpRokkk21UCDjfkjarodaDTTsdxbA4fS51LyskKI7v-H_Wr_&s=10"),
            ("Satin Evening Top", "H&M", "Party", 1299, 10,"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmg-1Q--uHwWC96H9wx1MQhLxcUv2EyxG0bcNol5Vs7Q6q6VQQ5BXnESE&s=10"),
            ("Embellished Party Dress", "Calvin Klein", "Party", 2999, 5,"https://www.missmosa.in/cdn/shop/files/Kamilla_Embellished_Party_Dress_8.jpg?format=webp&v=1782747189&width=450"),

            # Gym (46–50)
            ("Gym Training T-Shirt", "Nike", "Gym", 899, 20,"https://chkokko.com/cdn/shop/files/G_806fe873-8f55-443a-9acc-001eac5e8eda.jpg?v=1776858836"),
            ("Adidas Training Leggings", "Adidas", "Gym", 1299, 16,"https://brand.assets.adidas.com/image/upload/f_auto,q_auto:best,fl_lossy/global_training_evergreen_always_on_evergreen_ss25_launch_plp_gym_training_statement_card_6_d_07db293050.jpg"),
            ("Puma Sports Shorts", "Puma", "Gym", 799, 18,"https://assets.myntassets.com/w_412,q_50,,dpr_3,fl_progressive,f_webp/assets/images/2026/JULY/10/wzqMm0Qg_d0379a9efbd447a28d22cb60e59f5646.jpg"),
            ("Gym Performance Hoodie", "Nike", "Gym", 1799, 10,"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpqjastqTa2icd3weUH7mWZ-Tk8Bi6690x4SM78WST629cqKIQ_lNUBgGS&s=10"),
            ("Sports Training Top", "Adidas", "Gym", 999, 15,"https://m.media-amazon.com/images/I/71zk+Crgq6L._AC_UY1100_.jpg"),
        ]

        product_attributes = {
            # T-Shirts
            "Oversized Black T-Shirt": (["Black"], ["S", "M", "L", "XL"], "Casual"),
            "Classic White T-Shirt": (["White"], ["S", "M", "L", "XL"], "Casual"),
            "Graphic Print T-Shirt": (["Black", "White", "Red"], ["S", "M", "L", "XL"], "Casual"),
            "Cotton Polo T-Shirt": (["Black", "Blue", "White"], ["S", "M", "L", "XL"], "Casual"),
            "Striped T-Shirt": (["Blue", "White"], ["S", "M", "L", "XL"], "Casual"),

            # Shirts
            "Blue Casual Shirt": (["Blue"], ["S", "M", "L", "XL"], "Casual"),
            "Checked Flannel Shirt": (["Red", "Blue", "Black"], ["S", "M", "L", "XL"], "Casual"),
            "White Formal Shirt": (["White"], ["S", "M", "L", "XL"], "Formal"),
            "Linen Summer Shirt": (["Brown", "White"], ["S", "M", "L", "XL"], "Casual"),
            "Denim Shirt": (["Blue"], ["S", "M", "L", "XL"], "Casual"),

            # Jeans
            "Slim Fit Blue Jeans": (["Blue"], ["28", "30", "32", "34", "36"], "Casual"),
            "Black Straight Jeans": (["Black"], ["28", "30", "32", "34", "36"], "Casual"),
            "Classic Denim Jeans": (["Blue"], ["28", "30", "32", "34", "36"], "Casual"),
            "Relaxed Fit Jeans": (["Blue"], ["28", "30", "32", "34", "36"], "Casual"),
            "Dark Blue Skinny Jeans": (["Blue"], ["28", "30", "32", "34", "36"], "Casual"),

            # Dresses
            "Floral Summer Dress": (["Pink", "Yellow", "White"], ["S", "M", "L", "XL"], "Everyday"),
            "Black Party Dress": (["Black"], ["S", "M", "L", "XL"], "Party"),
            "Casual Midi Dress": (["Pink", "Brown"], ["S", "M", "L", "XL"], "Casual"),
            "Elegant Evening Dress": (["Blue", "Black"], ["S", "M", "L", "XL"], "Party"),
            "Printed Maxi Dress": (["Red", "Pink", "Blue"], ["S", "M", "L", "XL"], "Everyday"),

            # Jackets
            "Olive Green Jacket": (["Green"], ["S", "M", "L", "XL"], "Casual"),
            "Denim Jacket": (["Blue"], ["S", "M", "L", "XL"], "Casual"),
            "Black Bomber Jacket": (["Black"], ["S", "M", "L", "XL"], "Casual"),
            "Hooded Sports Jacket": (["Black", "Blue"], ["S", "M", "L", "XL"], "Sports"),
            "Classic Winter Jacket": (["Black", "Brown"], ["S", "M", "L", "XL"], "Casual"),

            # Shoes
            "Red Running Shoes": (["Red"], ["6", "7", "8", "9", "10"], "Sports"),
            "White Casual Sneakers": (["White"], ["6", "7", "8", "9", "10"], "Casual"),
            "Black Sports Shoes": (["Black"], ["6", "7", "8", "9", "10"], "Sports"),
            "Classic Leather Sneakers": (["Brown", "Black"], ["6", "7", "8", "9", "10"], "Casual"),
            "Everyday Walking Shoes": (["Black", "White"], ["6", "7", "8", "9", "10"], "Everyday"),

            # Casual
            "Casual Cotton Hoodie": (["Black", "Blue"], ["S", "M", "L", "XL"], "Casual"),
            "Beige Chino Trousers": (["Brown"], ["28", "30", "32", "34", "36"], "Casual"),
            "Everyday Joggers": (["Black", "Blue"], ["S", "M", "L", "XL"], "Everyday"),
            "Casual Denim Shorts": (["Blue"], ["S", "M", "L", "XL"], "Casual"),
            "Printed Summer Top": (["Pink", "Yellow", "White"], ["S", "M", "L", "XL"], "Everyday"),

            # Formal
            "Classic Black Blazer": (["Black"], ["S", "M", "L", "XL"], "Formal"),
            "Formal Grey Trousers": (["Black", "Brown"], ["28", "30", "32", "34", "36"], "Formal"),
            "Slim Fit Formal Suit": (["Black", "Blue"], ["S", "M", "L", "XL"], "Formal"),
            "Formal White Blouse": (["White"], ["S", "M", "L", "XL"], "Formal"),
            "Navy Blue Waistcoat": (["Blue"], ["S", "M", "L", "XL"], "Formal"),

            # Party
            "Sequin Party Top": (["Black", "Pink"], ["S", "M", "L", "XL"], "Party"),
            "Elegant Black Gown": (["Black"], ["S", "M", "L", "XL"], "Party"),
            "Party Wear Shirt": (["Black", "White"], ["S", "M", "L", "XL"], "Party"),
            "Satin Evening Top": (["Pink", "Black"], ["S", "M", "L", "XL"], "Party"),
            "Embellished Party Dress": (["Pink", "Black"], ["S", "M", "L", "XL"], "Party"),

            # Gym
            "Gym Training T-Shirt": (["Black", "Red"], ["S", "M", "L", "XL"], "Sports"),
            "Adidas Training Leggings": (["Black"], ["S", "M", "L", "XL"], "Sports"),
            "Puma Sports Shorts": (["Black", "Blue"], ["S", "M", "L", "XL"], "Sports"),
            "Gym Performance Hoodie": (["Black", "Blue"], ["S", "M", "L", "XL"], "Sports"),
            "Sports Training Top": (["Black", "White"], ["S", "M", "L", "XL"], "Sports"),
        }


       
        added = 0
        updated = 0

        for name, brand, category, price, stock, image in products:
            colors, sizes, dress_style = product_attributes[name]

            _, created = Product.objects.update_or_create(
                name=name,
                defaults={
                    "brand": brand,
                    "category": category,
                    "price": price,
                    "stock": stock,
                    "description": (
                        f"{name} from {brand}. "
                        f"A stylish {category.lower()} "
                        "fashion item for your wardrobe."
                    ),
                    "image": image,
                    "colors": colors,
                    "sizes": sizes,
                    "dress_style": dress_style,
                },
            )

            if created:
                added += 1
            else:
                updated += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Finished! Added {added} products and "
                f"updated {updated} existing products."
            )
        )
