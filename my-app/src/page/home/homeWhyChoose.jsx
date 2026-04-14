import React from 'react';
import { LiaSnowflakeSolid } from "react-icons/lia";
import whyChoose1 from '../../assets/images/whyChoose/img1.webp'
import whyChoose2 from '../../assets/images/whyChoose/img2.webp'
import whyChoose3 from '../../assets/images/whyChoose/img3.webp'
import whyChoose4 from '../../assets/images/whyChoose/img4.webp'
import whyChoose5 from '../../assets/images/whyChoose/img5.webp'
import whyChoose6 from '../../assets/images/whyChoose/img6.webp'

const HomeWhyChoose = () => {
    return (

        <section className="homeWhyChoose">
            <div className="container">
                <div className="homeWhyChooseMain">
                    <div className="homeWhyChooseCol1">
                        <div className="titleTag">
                            <div className="icon">
                                <LiaSnowflakeSolid />
                            </div>
                            <h3>Industries Served</h3>
                        </div>
                        <h2 className="title">Our Operational Business Ecosystem</h2>
                    </div>
                    <div className="homeWhyChooseCol2">
                        <div className="homeWhyChooseBox">
                            <div className="homeWhyChooseBoxThumbnail">
                                <img src={whyChoose1} alt="" />
                            </div>
                            <h4>Dairy Products</h4>
                            <p>Milk, curd, cheese, butter & ice cream</p>
                        </div>
                        <div className="homeWhyChooseBox">
                            <div className="homeWhyChooseBoxThumbnail">
                                <img src={whyChoose2} alt="" />
                            </div>
                            <h4>FMCG</h4>
                            <p>Packaged foods & beverages</p>
                        </div>
                        <div className="homeWhyChooseBox">
                            <div className="homeWhyChooseBoxThumbnail">
                                <img src={whyChoose3} alt="" />
                            </div>
                            <h4>Food & Beveragess</h4>
                            <p>Ready-to-eat & processed foods</p>
                        </div>
                        <div className="homeWhyChooseBox">
                            <div className="homeWhyChooseBoxThumbnail">
                                <img src={whyChoose4} alt="" />
                            </div>
                            <h4>Ice Cream</h4>
                            <p>Frozen dessert cold chain</p>
                        </div>
                        <div className="homeWhyChooseBox">
                            <div className="homeWhyChooseBoxThumbnail">
                                <img src={whyChoose5} alt="" />
                            </div>
                            <h4>Frozen Foods</h4>
                            <p>Frozen vegetables, meat & seafood</p>
                        </div>
                        <div className="homeWhyChooseBox">
                            <div className="homeWhyChooseBoxThumbnail">
                                <img src={whyChoose6} alt="" />
                            </div>
                            <h4>Agriculture & Perishables</h4>
                            <p>Fresh fruits, vegetables & flowers</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeWhyChoose;
